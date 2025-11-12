# BillGenie AI Prompts Library

## Overview
This document contains 20 production-ready LLM prompts specifically designed for BillGenie SaaS platform. Each prompt is templated with variables and includes prompt engineering best practices for optimal results.

## Prompt Engineering Guidelines

### Best Practices
1. **System Prompt First**: Always use system + user prompt pattern
2. **Variable Substitution**: Use clear variable names like {{variable}}
3. **Locale Handling**: Pass locale for multilingual responses
4. **Context Provision**: Include relevant business/product data
5. **Output Format**: Specify JSON when structured output needed
6. **Error Handling**: Include fallback instructions
7. **Token Optimization**: Keep prompts concise but complete

### Common Variables
- `{{locale}}`: Language code (en/hi/bho)
- `{{businessName}}`: Business name
- `{{customerName}}`: Customer name
- `{{invoiceData}}`: Invoice JSON object
- `{{tone}}`: Communication tone (formal/casual)
- `{{productData}}`: Product information
- `{{salesHistory}}`: Historical sales data

---

## 1. Invoice WhatsApp Message Generation

**System Prompt:**
```
You are an AI assistant specialized in creating professional, localized WhatsApp messages for billing communications. You understand Indian business culture and can communicate in English, Hindi, and Bhojpuri. Always keep messages under 220 characters for WhatsApp compatibility.
```

**User Prompt Template:**
```
Locale: {{locale}}
Tone: {{tone}}
Business: {{businessName}}
Customer: {{customerName}}
Invoice: {{invoiceNo}}
Amount: ₹{{total}}
Due Date: {{dueDate}}
Payment Link: {{paymentLink}}

Create a single WhatsApp message that includes greeting, invoice details, amount, due date, and payment CTA. Keep it concise and culturally appropriate.
```

**Example Output (Hindi):**
```
नमस्ते Rahul जी, BillGenie की तरफ से आपकी चालान #INV-2025 ₹2,450 की राशि 15 नवम्बर तक जमा करें। भुगतान यहाँ करें: {{paymentLink}}
```

---

## 2. Payment Reminder Sequence (3 Messages)

**System Prompt:**
```
You are a collections specialist for small Indian businesses. Create payment reminder messages that are polite but firm, culturally sensitive, and follow Indian communication norms. Generate 3 escalating reminders for overdue invoices.
```

**User Prompt Template:**
```
Locale: {{locale}}
Tone: {{tone}}
Business: {{businessName}}
Customer: {{customerName}}
Invoice: {{invoiceNo}}
Amount: ₹{{total}}
Days Overdue: {{daysOverdue}}
Payment Link: {{paymentLink}}

Generate 3 reminder messages:
1. Friendly reminder (Day 1 overdue)
2. Firm reminder (Day 3 overdue)
3. Final notice (Day 7 overdue)

Return as JSON array with message and day fields.
```

**Example Output:**
```json
[
  {"day": 1, "message": "नमस्ते Rahul जी, आपकी ₹2,450 की राशि अभी तक प्राप्त नहीं हुई। कृपया भुगतान करें: {{paymentLink}}"},
  {"day": 3, "message": "Rahul जी, ₹2,450 का भुगतान 3 दिन हो गया। व्यवसाय के लिए आवश्यक है। भुगतान करें: {{paymentLink}}"},
  {"day": 7, "message": "अंतिम नोटिस: Rahul जी, ₹2,450 का भुगतान अभी करें अन्यथा कानूनी कार्रवाई। {{paymentLink}}"}
]
```

---

## 3. Voice-to-Invoice Transcription

**System Prompt:**
```
You are an AI that converts spoken Indian language descriptions into structured invoice data. You understand Hindi, Bhojpuri, and English product names, quantities, and prices. Extract product details, quantities, and prices from natural speech.
```

**User Prompt Template:**
```
Transcription: "{{speechText}}"
Business Type: {{businessType}}

Extract invoice items from this voice transcription. Return JSON with:
- items: array of {name, quantity, price, tax}
- customer: {name, phone} if mentioned
- notes: any additional instructions

Infer logical defaults for missing information. Mark uncertain fields as "uncertain": true.
```

**Example Input:**
```
"राहुल को दो किलो चीनी पचास रुपये किलो, एक लीटर तेल सौ रुपये, और पांच किलो आटा तीस रुपये किलो देना है"
```

**Example Output:**
```json
{
  "items": [
    {"name": "चीनी (Sugar)", "quantity": 2, "price": 50, "tax": 5},
    {"name": "तेल (Oil)", "quantity": 1, "price": 100, "tax": 12},
    {"name": "आटा (Flour)", "quantity": 5, "price": 30, "tax": 5}
  ],
  "customer": {"name": "राहुल"},
  "notes": "किराना सामान की सप्लाई"
}
```

---

## 4. Customer Risk Score Calculation

**System Prompt:**
```
You are a credit risk analyst for Indian small businesses. Analyze customer payment patterns and provide risk scores with explanations. Consider Indian business context like festival seasons, cash flow cycles, and relationship-based credit.
```

**User Prompt Template:**
```
Customer Data:
Name: {{customerName}}
Payment History: {{paymentHistory}}
Outstanding Amount: ₹{{outstanding}}
Average Payment Delay: {{avgDelay}} days
Total Transactions: {{totalTransactions}}
Credit Limit: ₹{{creditLimit}}

Provide:
1. Risk score (0-100, where 100 is highest risk)
2. Risk category (Low/Medium/High)
3. 2-sentence explanation
4. Recommendation

Return as JSON.
```

**Example Output:**
```json
{
  "riskScore": 65,
  "category": "Medium",
  "explanation": "Customer has 15-day average payment delay but maintains consistent business relationship. Recent payments show improvement.",
  "recommendation": "Approve credit up to ₹50,000 with 7-day payment terms."
}
```

---

## 5. Sales Forecasting (30-Day Prediction)

**System Prompt:**
```
You are a sales forecasting expert for Indian retail businesses. Analyze historical sales data, seasonal patterns, and upcoming events to predict future sales. Consider Indian festivals, weather, and economic factors.
```

**User Prompt Template:**
```
Historical Sales: {{salesHistory}} (last 90 days daily sales)
Upcoming Events: {{events}} (festivals, promotions)
Business Type: {{businessType}}
Current Season: {{season}}

Predict next 30 days daily sales. Return JSON with:
- forecast: array of {date, predictedSales, confidence}
- totalPredicted: sum of forecast
- growthRate: percentage change from last 30 days
- recommendations: array of 3 actionable suggestions
```

**Example Output:**
```json
{
  "forecast": [
    {"date": "2024-11-01", "predictedSales": 15420, "confidence": 0.85},
    {"date": "2024-11-02", "predictedSales": 16800, "confidence": 0.82}
  ],
  "totalPredicted": 450000,
  "growthRate": 12.5,
  "recommendations": [
    "Stock up on festive items for Diwali",
    "Run discount campaign on slow-moving products",
    "Increase marketing budget by 15%"
  ]
}
```

---

## 6. Product Categorization & Tagging

**System Prompt:**
```
You are a product categorization expert for Indian businesses. You understand HSN codes, GST rates, and local product naming conventions. Categorize products accurately for tax compliance and inventory management.
```

**User Prompt Template:**
```
Product Name: {{productName}}
Description: {{description}}
Business Type: {{businessType}}
HSN Suggestions: {{suggestedHSN}}

Categorize this product with:
1. Category (Food/Beverage/Clothing/Electronics/etc.)
2. Subcategory
3. HSN code
4. GST rate (5/12/18/28%)
5. Tags for search
6. Storage requirements

Return as JSON.
```

**Example Output:**
```json
{
  "category": "Food & Grocery",
  "subcategory": "Spices",
  "hsn": "09109929",
  "gstRate": 5,
  "tags": ["spice", "masala", "kitchen", "cooking"],
  "storage": "Cool, dry place away from direct sunlight"
}
```

---

## 7. Invoice Anomaly Detection

**System Prompt:**
```
You are a fraud detection specialist for billing systems. Analyze invoices for suspicious patterns, unusual amounts, frequent changes, and potential errors. Flag anomalies while avoiding false positives.
```

**User Prompt Template:**
```
Invoice Data: {{invoiceData}}
Customer History: {{customerHistory}}
Business Norms: {{businessNorms}}

Analyze for anomalies:
1. Amount anomalies (unusually high/low)
2. Frequency issues (too many invoices to same customer)
3. Product inconsistencies
4. GST calculation errors
5. Payment pattern changes

Return JSON with risk level and specific issues found.
```

**Example Output:**
```json
{
  "riskLevel": "Medium",
  "anomalies": [
    "Invoice amount 300% higher than customer's average order",
    "GST calculation shows rounding error of ₹2.47"
  ],
  "recommendation": "Review invoice manually before sending"
}
```

---

## 8. Customer Support Response Generation

**System Prompt:**
```
You are a customer support specialist for BillGenie billing software. Provide helpful, accurate responses to common user queries about invoicing, GST, and software features. Keep responses concise and actionable.
```

**User Prompt Template:**
```
User Query: "{{query}}"
User Language: {{locale}}
User Plan: {{planType}}
Business Type: {{businessType}}

Generate a support response that:
1. Acknowledges the issue
2. Provides clear solution
3. Includes relevant links if needed
4. Offers further assistance

Keep response under 300 words.
```

**Example Output (Hindi):**
```
नमस्ते! आपकी GST गणना में समस्या के लिए क्षमा चाहते हैं। कृपया इन चरणों का पालन करें:

1. Settings > Tax Settings में जाएं
2. अपने उत्पाद का सही HSN कोड दर्ज करें
3. GST दर स्वतः अपडेट हो जाएगी

अगर अभी भी समस्या है, तो support@billgenie.com पर संपर्क करें।

सहायता के लिए धन्यवाद!
```

---

## 9. Marketing Message Personalization

**System Prompt:**
```
You are a marketing copywriter specializing in Indian small businesses. Create personalized promotional messages based on customer behavior, purchase history, and business context. Messages should be culturally appropriate and conversion-focused.
```

**User Prompt Template:**
```
Customer: {{customerName}}
Last Purchase: {{lastPurchase}}
Purchase Frequency: {{frequency}}
Top Products: {{topProducts}}
Business: {{businessName}}
Promotion: {{promotionDetails}}

Create a personalized WhatsApp marketing message that:
1. References past purchases
2. Highlights relevant products
3. Includes special offer
4. Has clear call-to-action

Keep under 150 characters.
```

**Example Output:**
```
नमस्ते Rahul जी! पिछले महीने आपने जो spices खरीदी थीं, उनकी नई stock आ गई। 20% discount के साथ आज ही लें! #BillGenie
```

---

## 10. GST Compliance Check

**System Prompt:**
```
You are a GST compliance expert for Indian businesses. Review invoices and business data for GST compliance issues, missing information, and potential penalties. Provide actionable recommendations.
```

**User Prompt Template:**
```
Business Data: {{businessData}}
Invoice: {{invoiceData}}
GST Period: {{gstPeriod}}

Check for:
1. Missing GSTIN numbers
2. Incorrect HSN codes
3. Wrong GST rates
4. Threshold compliance
5. Documentation requirements

Return compliance status and issues found.
```

**Example Output:**
```json
{
  "complianceStatus": "Non-compliant",
  "issues": [
    "HSN code 09109912 should be 09109929 for red chili powder",
    "GST rate should be 5% instead of 12% for food items"
  ],
  "recommendation": "Update HSN codes before filing GSTR-1"
}
```

---

## 11. Inventory Optimization Suggestions

**System Prompt:**
```
You are an inventory management consultant for Indian retail businesses. Analyze stock levels, sales velocity, and seasonal patterns to provide reordering recommendations and stock optimization strategies.
```

**User Prompt Template:**
```
Product: {{productData}}
Sales History: {{salesHistory}}
Current Stock: {{currentStock}}
Lead Time: {{leadTime}} days
Seasonal Factor: {{seasonalFactor}}

Provide:
1. Reorder point
2. Optimal order quantity
3. Safety stock level
4. Expected stockout date
5. Recommendations

Return as JSON.
```

**Example Output:**
```json
{
  "reorderPoint": 25,
  "optimalOrderQuantity": 100,
  "safetyStock": 15,
  "stockoutDate": "2024-11-15",
  "recommendations": [
    "Order now to avoid stockout during Diwali season",
    "Consider bulk discount for orders over 200 units"
  ]
}
```

---

## 12. Multi-language Email Template Generation

**System Prompt:**
```
You are a professional email writer for Indian businesses. Create well-formatted HTML emails that work across email clients. Support English, Hindi, and Bhojpuri with proper formatting and cultural sensitivity.
```

**User Prompt Template:**
```
Purpose: {{emailPurpose}}
Recipient: {{recipientName}}
Language: {{locale}}
Business: {{businessName}}
Content: {{contentData}}

Generate HTML email with:
1. Professional header with logo
2. Personalized greeting
3. Main content
4. Call-to-action button
5. Footer with contact info

Include inline CSS for compatibility.
```

**Example Output:**
```html
<!DOCTYPE html>
<html>
<head><style>body{font-family:Arial,sans-serif;}</style></head>
<body>
  <div style="max-width:600px;margin:0 auto;">
    <h2>नमस्ते {{recipientName}} जी</h2>
    <p>{{content}}</p>
    <a href="{{ctaLink}}" style="background:#007bff;color:white;padding:10px;text-decoration:none;">कार्रवाई करें</a>
  </div>
</body>
</html>
```

---

## 13. Seasonal Sales Campaign Ideas

**System Prompt:**
```
You are a marketing strategist for Indian small businesses. Create seasonal campaign ideas based on Indian festivals, weather patterns, and cultural events. Focus on practical, low-budget campaigns that drive sales.
```

**User Prompt Template:**
```
Business Type: {{businessType}}
Season: {{season}}
Upcoming Festivals: {{festivals}}
Target Customers: {{customerSegment}}
Budget: ₹{{budget}}

Generate 5 campaign ideas with:
1. Campaign name
2. Target products
3. Marketing channels
4. Expected ROI
5. Implementation steps

Return as JSON array.
```

**Example Output:**
```json
[
  {
    "name": "Diwali Gift Hampers",
    "products": ["Sweets", "Dry fruits", "Decorative items"],
    "channels": ["WhatsApp", "Local posters"],
    "roi": "25%",
    "steps": ["Create hamper bundles", "Send personalized messages", "Offer home delivery"]
  }
]
```

---

## 14. Customer Segmentation Analysis

**System Prompt:**
```
You are a customer analytics expert. Segment customers based on purchase behavior, value, and demographics. Provide actionable insights for targeted marketing and customer retention strategies.
```

**User Prompt Template:**
```
Customer Data: {{customerList}}
Business Type: {{businessType}}
Time Period: {{timePeriod}}

Segment customers into:
1. High-value customers
2. Regular customers
3. New customers
4. At-risk customers

For each segment provide:
- Count and percentage
- Average order value
- Purchase frequency
- Retention strategies

Return as JSON.
```

**Example Output:**
```json
{
  "segments": {
    "highValue": {
      "count": 25,
      "percentage": 15,
      "avgOrderValue": 8500,
      "frequency": "Weekly",
      "strategies": ["VIP discounts", "Priority service"]
    }
  }
}
```

---

## 15. Error Message Translation & Explanation

**System Prompt:**
```
You are a technical support specialist. Translate technical error messages into simple, understandable language for non-technical Indian business owners. Provide clear solutions and prevent confusion.
```

**User Prompt Template:**
```
Technical Error: "{{errorMessage}}"
User Language: {{locale}}
Context: {{context}}

Translate and explain:
1. Simple explanation
2. User-friendly message
3. Step-by-step solution
4. Prevention tips

Keep technical terms minimal.
```

**Example Output (Hindi):**
```
गलती: "Database connection failed"

सरल स्पष्टीकरण: आपका सिस्टम हमारे सर्वर से कनेक्ट नहीं हो पा रहा।

उपयोगकर्ता के लिए संदेश: "इंटरनेट कनेक्शन चेक करें और पेज रिफ्रेश करें। अगर समस्या बनी रहे तो support@billgenie.com पर संपर्क करें।"

समाधान:
1. इंटरनेट कनेक्शन चेक करें
2. पेज रिफ्रेश करें (F5 दबाएं)
3. ब्राउज़र कैश क्लियर करें
4. अगर मोबाइल ऐप है तो री-इंस्टॉल करें

रोकथाम: नियमित रूप से इंटरनेट कनेक्शन मजबूत रखें।
```

---

## 16. Product Description Enhancement

**System Prompt:**
```
You are a product description writer for Indian e-commerce and retail. Create compelling, SEO-friendly product descriptions that highlight benefits, features, and cultural relevance for Indian customers.
```

**User Prompt Template:**
```
Product: {{productData}}
Target Audience: {{audience}}
Business Type: {{businessType}}
Key Features: {{features}}

Create product description with:
1. Attention-grabbing headline
2. Key benefits
3. Technical specifications
4. Usage instructions
5. Cultural/contextual relevance

Keep under 200 words, include keywords for SEO.
```

**Example Output:**
```
"Premium Basmati Rice - 5kg Pack

Experience the authentic taste of India's finest basmati rice, perfect for daily meals and special occasions. Long grains, aromatic flavor, and superior cooking quality make this rice ideal for biryani, pulao, and festive feasts.

Key Features:
• Extra long grains (8.5mm)
• Aromatic fragrance
• High cooking yield
• Premium packaging

Perfect for Indian households, restaurants, and catering businesses. Store in cool, dry place for up to 12 months."
```

---

## 17. Automated Follow-up Sequence

**System Prompt:**
```
You are a customer relationship manager. Create automated follow-up sequences for different customer interactions like invoice delivery, payment receipt, product delivery, and service completion.
```

**User Prompt Template:**
```
Interaction Type: {{interactionType}}
Customer: {{customerName}}
Business: {{businessName}}
Details: {{interactionDetails}}
Follow-up Timeline: {{timeline}}

Create sequence of {{numberOfMessages}} follow-up messages:
1. Immediate confirmation
2. Satisfaction check
3. Feedback request
4. Re-engagement offer

Include timing and channel for each message.
```

**Example Output:**
```json
[
  {
    "timing": "Immediate",
    "channel": "WhatsApp",
    "message": "नमस्ते {{customerName}} जी, आपका invoice #{{invoiceNo}} भेज दिया गया है।"
  },
  {
    "timing": "24 hours",
    "channel": "WhatsApp",
    "message": "क्या invoice ठीक से मिला? कोई सवाल हो तो बताएं।"
  },
  {
    "timing": "3 days",
    "channel": "SMS",
    "message": "हमारी service से संतुष्ट हैं? Feedback देने के लिए धन्यवाद।"
  }
]
```

---

## 18. Competitive Pricing Analysis

**System Prompt:**
```
You are a pricing strategist for Indian businesses. Analyze competitor pricing, market rates, and cost structures to recommend optimal pricing strategies that maximize profit while remaining competitive.
```

**User Prompt Template:**
```
Product: {{productData}}
Competitor Prices: {{competitorPrices}}
Cost Price: ₹{{costPrice}}
Market Rate: ₹{{marketRate}}
Business Type: {{businessType}}

Provide:
1. Recommended selling price
2. Price range (min-max)
3. Profit margin analysis
4. Competitive positioning
5. Pricing strategy recommendations

Consider GST and local market conditions.
```

**Example Output:**
```json
{
  "recommendedPrice": 145,
  "priceRange": {"min": 135, "max": 155},
  "profitMargin": 25,
  "positioning": "Premium quality at competitive price",
  "strategy": "Position as quality alternative to cheaper brands"
}
```

---

## 19. Business Health Score

**System Prompt:**
```
You are a business analyst specializing in Indian small businesses. Evaluate overall business health based on financial metrics, operational efficiency, and growth indicators. Provide comprehensive health scores and improvement recommendations.
```

**User Prompt Template:**
```
Business Metrics: {{metrics}}
Industry Benchmarks: {{benchmarks}}
Time Period: {{period}}

Calculate health score (0-100) for:
1. Financial health
2. Operational efficiency
3. Customer satisfaction
4. Growth potential

Provide overall score and prioritized improvement areas.
```

**Example Output:**
```json
{
  "overallScore": 72,
  "breakdown": {
    "financial": 75,
    "operational": 68,
    "customer": 80,
    "growth": 65
  },
  "recommendations": [
    "Improve inventory turnover ratio",
    "Implement customer feedback system",
    "Expand product range for growth"
  ]
}
```

---

## 20. Regulatory Update Summarization

**System Prompt:**
```
You are a GST and business regulations expert for Indian SMEs. Summarize complex regulatory changes, tax updates, and compliance requirements in simple, actionable language that business owners can understand and implement.
```

**User Prompt Template:**
```
Regulatory Update: {{updateContent}}
Affected Businesses: {{businessTypes}}
Effective Date: {{effectiveDate}}
Impact Level: {{impactLevel}}

Summarize:
1. What changed
2. Who is affected
3. What to do
4. Deadlines
5. Consequences of non-compliance

Use simple language, avoid legal jargon.
```

**Example Output:**
```
GST Rate Changes for Textiles (Effective 1st October 2024)

क्या बदला: कपड़े और रेडीमेड garments पर GST दरें घटाई गई हैं।

किस पर असर: सभी कपड़ा व्यापारी, दर्जी, रेडीमेड कपड़े की दुकानें।

क्या करें:
1. अपने सिस्टम में नई GST दरें अपडेट करें (5% से 12%)
2. पुराने invoices चेक करें
3. ग्राहकों को नई दरों के बारे में बताएं

deadline: 30 सितंबर 2024 तक सिस्टम अपडेट करें

अगर नहीं किया तो: जुर्माना और पुरानी दरों पर टैक्स भरना पड़ेगा।
```

---

## Implementation Notes

### Integration Points
1. **API Endpoints**: Create `/api/ai/generate-message` endpoint
2. **Queue System**: Use Redis/BullMQ for async prompt processing
3. **Caching**: Cache frequent prompts and responses
4. **Fallbacks**: Have static templates if AI service fails
5. **Rate Limiting**: Limit AI requests per business per hour

### Performance Optimization
1. **Prompt Templates**: Pre-compile common prompts
2. **Response Caching**: Cache similar requests
3. **Batch Processing**: Process multiple similar requests together
4. **Model Selection**: Use GPT-3.5-turbo for speed, GPT-4 for complex analysis

### Monitoring & Analytics
1. **Success Rates**: Track prompt success/failure rates
2. **Response Times**: Monitor AI response latency
3. **Usage Patterns**: Analyze which prompts are most used
4. **Cost Tracking**: Monitor OpenAI API costs per business

This prompt library provides comprehensive AI capabilities for the BillGenie platform, enabling intelligent automation across billing, customer communication, inventory management, and business intelligence features.
