const axios = require('axios')
const nodemailer = require('nodemailer')

/**
 * Send invoice notification via various channels
 */
const sendInvoiceNotification = async (invoice, channel, customMessage = null) => {
  try {
    switch (channel.toLowerCase()) {
      case 'whatsapp':
        return await sendWhatsAppMessage(invoice, customMessage)
      case 'sms':
        return await sendSMSMessage(invoice, customMessage)
      case 'email':
        return await sendEmailMessage(invoice, customMessage)
      default:
        throw new Error(`Unsupported channel: ${channel}`)
    }
  } catch (error) {
    console.error(`Notification error (${channel}):`, error)
    return {
      success: false,
      error: error.message,
      channel
    }
  }
}

/**
 * Send WhatsApp message using Meta Cloud API
 */
const sendWhatsAppMessage = async (invoice, customMessage) => {
  try {
    const accessToken = process.env.WHATSAPP_ACCESS_TOKEN
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID

    if (!accessToken || !phoneNumberId) {
      throw new Error('WhatsApp credentials not configured')
    }

    // Format phone number (remove +91 if present)
    const phoneNumber = invoice.customer.phone.replace(/^\+91/, '')

    // Default message
    const defaultMessage = `Hi ${invoice.customer.name},

Your invoice ${invoice.invoiceNo} for ₹${invoice.financials.total.toFixed(2)} is ready.

View/Download: ${invoice.paymentLinks.upi || 'Link not available'}

Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}

Thank you for your business!
BillGenie`

    const message = customMessage || defaultMessage

    const payload = {
      messaging_product: 'whatsapp',
      to: `91${phoneNumber}`,
      type: 'text',
      text: {
        body: message
      }
    }

    const response = await axios.post(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      payload,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    )

    return {
      success: true,
      messageId: response.data.messages?.[0]?.id,
      channel: 'whatsapp',
      data: response.data
    }

  } catch (error) {
    console.error('WhatsApp sending error:', error.response?.data || error.message)
    throw new Error('Failed to send WhatsApp message')
  }
}

/**
 * Send SMS message using Twilio or Fast2SMS
 */
const sendSMSMessage = async (invoice, customMessage) => {
  try {
    // Format phone number
    const phoneNumber = invoice.customer.phone.replace(/^\+91/, '')

    // Default message (keep it short for SMS)
    const defaultMessage = `BillGenie: Invoice ${invoice.invoiceNo} for ₹${invoice.financials.total.toFixed(2)} due ${new Date(invoice.dueDate).toLocaleDateString()}`

    const message = customMessage || defaultMessage

    let result

    // Try Twilio first
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      const twilio = require('twilio')
      const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)

      const twilioMessage = await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: `+91${phoneNumber}`
      })

      result = {
        success: true,
        messageId: twilioMessage.sid,
        provider: 'twilio',
        channel: 'sms',
        data: twilioMessage
      }
    }
    // Fallback to Fast2SMS
    else if (process.env.FAST2SMS_API_KEY) {
      const fast2SMSResponse = await axios.post(
        'https://www.fast2sms.com/dev/bulkV2',
        {
          route: 'q',
          message,
          language: 'english',
          numbers: phoneNumber
        },
        {
          headers: {
            'authorization': process.env.FAST2SMS_API_KEY,
            'Content-Type': 'application/json'
          }
        }
      )

      result = {
        success: true,
        messageId: fast2SMSResponse.data.request_id,
        provider: 'fast2sms',
        channel: 'sms',
        data: fast2SMSResponse.data
      }
    } else {
      throw new Error('SMS service not configured')
    }

    return result

  } catch (error) {
    console.error('SMS sending error:', error.response?.data || error.message)
    throw new Error('Failed to send SMS')
  }
}

/**
 * Send email message
 */
const sendEmailMessage = async (invoice, customMessage) => {
  try {
    if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER) {
      throw new Error('Email service not configured')
    }

    // Create transporter
    const transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT || 587,
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    // Default message
    const defaultSubject = `Invoice ${invoice.invoiceNo} from BillGenie`
    const defaultHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Invoice from BillGenie</h2>
        <p>Hi ${invoice.customer.name},</p>
        <p>Your invoice is ready for viewing.</p>

        <div style="background: #f8f9fa; padding: 20px; margin: 20px 0; border-radius: 5px;">
          <p><strong>Invoice Number:</strong> ${invoice.invoiceNo}</p>
          <p><strong>Amount:</strong> ₹${invoice.financials.total.toFixed(2)}</p>
          <p><strong>Due Date:</strong> ${new Date(invoice.dueDate).toLocaleDateString()}</p>
        </div>

        ${invoice.metadata.pdfUrl ? `
          <p><a href="${invoice.metadata.pdfUrl}" style="background: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Invoice</a></p>
        ` : ''}

        <p>Thank you for your business!</p>
        <p>Best regards,<br>BillGenie Team</p>
      </div>
    `

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: invoice.customer.email,
      subject: defaultSubject,
      html: customMessage || defaultHtml
    }

    const info = await transporter.sendMail(mailOptions)

    return {
      success: true,
      messageId: info.messageId,
      channel: 'email',
      data: info
    }

  } catch (error) {
    console.error('Email sending error:', error)
    throw new Error('Failed to send email')
  }
}

/**
 * Send bulk notifications
 */
const sendBulkNotifications = async (notifications) => {
  const results = []

  for (const notification of notifications) {
    try {
      const result = await sendInvoiceNotification(
        notification.invoice,
        notification.channel,
        notification.message
      )
      results.push({
        ...result,
        customerId: notification.customerId,
        invoiceId: notification.invoiceId
      })
    } catch (error) {
      results.push({
        success: false,
        error: error.message,
        channel: notification.channel,
        customerId: notification.customerId,
        invoiceId: notification.invoiceId
      })
    }

    // Small delay to avoid rate limits
    await new Promise(resolve => setTimeout(resolve, 100))
  }

  return results
}

/**
 * Send payment reminder
 */
const sendPaymentReminder = async (invoice, channel = 'whatsapp') => {
  try {
    const daysOverdue = invoice.daysOverdue || 0
    const reminderMessage = daysOverdue > 0
      ? `Payment reminder: Your invoice ${invoice.invoiceNo} for ₹${invoice.financials.total.toFixed(2)} is ${daysOverdue} days overdue. Please pay at your earliest convenience.`
      : `Payment reminder: Your invoice ${invoice.invoiceNo} for ₹${invoice.financials.total.toFixed(2)} is due on ${new Date(invoice.dueDate).toLocaleDateString()}.`

    return await sendInvoiceNotification(invoice, channel, reminderMessage)
  } catch (error) {
    console.error('Payment reminder error:', error)
    throw error
  }
}

/**
 * Send payment receipt
 */
const sendPaymentReceipt = async (invoice, payment, channel = 'whatsapp') => {
  try {
    const receiptMessage = `Payment received: ₹${payment.amount.toFixed(2)} for invoice ${invoice.invoiceNo} via ${payment.method}. Thank you for your payment!`

    return await sendInvoiceNotification(invoice, channel, receiptMessage)
  } catch (error) {
    console.error('Payment receipt error:', error)
    throw error
  }
}

module.exports = {
  sendInvoiceNotification,
  sendWhatsAppMessage,
  sendSMSMessage,
  sendEmailMessage,
  sendBulkNotifications,
  sendPaymentReminder,
  sendPaymentReceipt
}
