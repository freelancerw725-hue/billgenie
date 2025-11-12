const PDFDocument = require('pdfkit')
const fs = require('fs').promises
const path = require('path')

/**
 * Generate invoice PDF
 */
const generatePDF = async (invoice) => {
  try {
    // Create PDF document
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50,
      bufferPages: true
    })

    // Collect PDF data
    const buffers = []
    doc.on('data', buffers.push.bind(buffers))
    doc.on('end', () => {})

    // Generate PDF content
    await generateInvoicePDF(doc, invoice)

    // Finalize PDF
    doc.end()

    // Wait for PDF to be generated
    await new Promise((resolve) => {
      doc.on('end', resolve)
    })

    // Combine buffers
    const pdfBuffer = Buffer.concat(buffers)

    // Save to file (in production, save to cloud storage)
    const fileName = `invoice-${invoice.invoiceNo}.pdf`
    const filePath = path.join(__dirname, '../temp', fileName)

    // Ensure temp directory exists
    await fs.mkdir(path.dirname(filePath), { recursive: true })

    // Write file
    await fs.writeFile(filePath, pdfBuffer)

    // Return file URL (in production, return cloud storage URL)
    const pdfUrl = `${process.env.BASE_URL || 'http://localhost:3001'}/temp/${fileName}`

    return pdfUrl

  } catch (error) {
    console.error('PDF generation error:', error)
    throw new Error('Failed to generate PDF')
  }
}

/**
 * Generate invoice PDF content
 */
const generateInvoicePDF = async (doc, invoice) => {
  try {
    // Colors and fonts
    const primaryColor = '#3b82f6'
    const secondaryColor = '#64748b'
    const textColor = '#1e293b'

    // Header
    doc.fillColor(primaryColor)
      .fontSize(24)
      .font('Helvetica-Bold')
      .text('BILLGENIE', 50, 50)

    doc.fillColor(secondaryColor)
      .fontSize(12)
      .font('Helvetica')
      .text('Billing Made Simple', 50, 75)

    // Invoice title
    doc.fillColor(textColor)
      .fontSize(18)
      .font('Helvetica-Bold')
      .text('INVOICE', 400, 50, { align: 'right' })

    // Invoice number and date
    doc.fillColor(textColor)
      .fontSize(12)
      .font('Helvetica-Bold')
      .text(`Invoice No: ${invoice.invoiceNo}`, 400, 80, { align: 'right' })

    doc.font('Helvetica')
      .text(`Date: ${new Date(invoice.createdAt).toLocaleDateString()}`, 400, 95, { align: 'right' })

    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, 400, 110, { align: 'right' })

    // Business details (From)
    doc.fillColor(textColor)
      .fontSize(14)
      .font('Helvetica-Bold')
      .text('From:', 50, 130)

    // Note: In production, get business details from populated data
    const businessName = 'Business Name' // invoice.businessId.name
    const businessAddress = 'Business Address' // invoice.businessId.address

    doc.fontSize(12)
      .font('Helvetica')
      .text(businessName, 50, 150)
      .text(businessAddress, 50, 165)

    // Customer details (To)
    doc.fillColor(textColor)
      .fontSize(14)
      .font('Helvetica-Bold')
      .text('To:', 300, 130)

    doc.fontSize(12)
      .font('Helvetica')
      .text(invoice.customer.name, 300, 150)
      .text(invoice.customer.phone, 300, 165)

    if (invoice.customer.gstin) {
      doc.text(`GSTIN: ${invoice.customer.gstin}`, 300, 180)
    }

    // Items table
    const tableTop = 220
    const itemCodeX = 50
    const descriptionX = 120
    const quantityX = 320
    const rateX = 380
    const amountX = 450

    // Table header
    doc.fillColor(primaryColor)
      .fontSize(12)
      .font('Helvetica-Bold')

    doc.text('Item', itemCodeX, tableTop)
      .text('Description', descriptionX, tableTop)
      .text('Qty', quantityX, tableTop, { width: 40, align: 'center' })
      .text('Rate', rateX, tableTop, { width: 60, align: 'right' })
      .text('Amount', amountX, tableTop, { width: 80, align: 'right' })

    // Table line
    doc.moveTo(50, tableTop + 15)
      .lineTo(550, tableTop + 15)
      .stroke(primaryColor)

    // Table rows
    let yPosition = tableTop + 25
    doc.fillColor(textColor)
      .font('Helvetica')

    invoice.items.forEach((item, index) => {
      const itemTotal = item.total

      doc.fontSize(10)
        .text(item.name, itemCodeX, yPosition)
        .text(item.description || '', descriptionX, yPosition, { width: 180 })
        .text(item.quantity.toString(), quantityX, yPosition, { width: 40, align: 'center' })
        .text(`₹${item.unitPrice.toFixed(2)}`, rateX, yPosition, { width: 60, align: 'right' })
        .text(`₹${itemTotal.toFixed(2)}`, amountX, yPosition, { width: 80, align: 'right' })

      yPosition += 20

      // Add tax info if applicable
      if (item.taxRate > 0) {
        doc.fontSize(8)
          .fillColor(secondaryColor)
          .text(`GST @ ${item.taxRate}%: ₹${item.taxAmount.toFixed(2)}`, descriptionX, yPosition, { width: 180 })
          .fillColor(textColor)
        yPosition += 15
      }
    })

    // Totals section
    yPosition += 20
    const totalsX = 350

    doc.fillColor(textColor)
      .fontSize(12)
      .font('Helvetica-Bold')

    doc.text('Subtotal:', totalsX, yPosition, { width: 80, align: 'right' })
      .text(`₹${invoice.financials.subtotal.toFixed(2)}`, amountX, yPosition, { width: 80, align: 'right' })

    if (invoice.financials.discount > 0) {
      yPosition += 15
      doc.text('Discount:', totalsX, yPosition, { width: 80, align: 'right' })
        .text(`-₹${invoice.financials.discount.toFixed(2)}`, amountX, yPosition, { width: 80, align: 'right' })
    }

    yPosition += 15
    doc.text('Tax:', totalsX, yPosition, { width: 80, align: 'right' })
      .text(`₹${invoice.financials.taxAmount.toFixed(2)}`, amountX, yPosition, { width: 80, align: 'right' })

    // Total line
    yPosition += 10
    doc.moveTo(totalsX, yPosition)
      .lineTo(550, yPosition)
      .stroke(primaryColor)

    yPosition += 10
    doc.fillColor(primaryColor)
      .fontSize(14)
      .text('TOTAL:', totalsX, yPosition, { width: 80, align: 'right' })
      .text(`₹${invoice.financials.total.toFixed(2)}`, amountX, yPosition, { width: 80, align: 'right' })

    // Payment status
    yPosition += 30
    const statusText = invoice.status === 'paid' ? 'PAID' :
                      invoice.status === 'overdue' ? 'OVERDUE' : 'UNPAID'

    const statusColor = invoice.status === 'paid' ? '#10b981' :
                       invoice.status === 'overdue' ? '#ef4444' : '#f59e0b'

    doc.fillColor(statusColor)
      .fontSize(12)
      .font('Helvetica-Bold')
      .text(`Status: ${statusText}`, 50, yPosition)

    // Notes
    if (invoice.notes) {
      yPosition += 30
      doc.fillColor(textColor)
        .fontSize(10)
        .font('Helvetica-Bold')
        .text('Notes:', 50, yPosition)

      yPosition += 15
      doc.font('Helvetica')
        .text(invoice.notes, 50, yPosition, { width: 400 })
    }

    // Terms
    if (invoice.terms) {
      yPosition += 30
      doc.fillColor(textColor)
        .fontSize(10)
        .font('Helvetica-Bold')
        .text('Terms & Conditions:', 50, yPosition)

      yPosition += 15
      doc.font('Helvetica')
        .text(invoice.terms, 50, yPosition, { width: 400 })
    }

    // Footer
    const footerY = doc.page.height - 50
    doc.fillColor(secondaryColor)
      .fontSize(8)
      .font('Helvetica')
      .text('Thank you for your business!', 50, footerY, { align: 'center' })

    doc.text('Generated by BillGenie - www.billgenie.com', 50, footerY + 10, { align: 'center' })

  } catch (error) {
    console.error('PDF content generation error:', error)
    throw error
  }
}

/**
 * Delete PDF file
 */
const deletePDF = async (filePath) => {
  try {
    await fs.unlink(filePath)
  } catch (error) {
    console.error('PDF deletion error:', error)
  }
}

/**
 * Generate invoice number (utility function)
 */
const generateInvoiceNumber = (business, date = new Date()) => {
  const prefix = business.config?.invoicePrefix || 'INV'
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')

  // In production, you'd track sequence numbers in database
  const sequence = Math.floor(Math.random() * 999) + 1
  const paddedSequence = String(sequence).padStart(4, '0')

  return `${prefix}-${year}${month}-${paddedSequence}`
}

module.exports = {
  generatePDF,
  deletePDF,
  generateInvoiceNumber
}
