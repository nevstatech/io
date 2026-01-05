# EmailJS Setup Instructions

Contact form ko email bhejne ke liye EmailJS configure karein.

## Steps:

### 1. EmailJS Account Banayein
1. https://www.emailjs.com/ par jayein
2. Free account banayein (sign up)

### 2. Email Service Add Karein
1. Dashboard mein "Email Services" section mein jayein
2. "Add New Service" click karein
3. Gmail select karein
4. Apna Gmail account connect karein (nevstatech@gmail.com)
5. Service ID note karein (example: `service_xxxxx`)

### 3. Email Template Banayein
1. Dashboard mein "Email Templates" section mein jayein
2. "Create New Template" click karein
3. Template name: "Contact Form"
4. Template content:
   ```
   From: {{from_name}} ({{from_email}})
   Subject: {{subject}}
   
   Message:
   {{message}}
   
   ---
   This email was sent from the contact form.
   ```
5. To Email: `nevstatech@gmail.com`
6. From Name: `{{from_name}}`
7. Reply To: `{{from_email}}`
8. Subject: `Contact Form: {{subject}}`
9. Template ID note karein (example: `template_xxxxx`)

### 4. Public Key Lein
1. Dashboard mein "Account" > "General" section mein jayein
2. "Public Key" copy karein

### 5. Code Mein Update Karein
`contact.js` file mein ye values replace karein:

```javascript
// Line 7: Public Key
emailjs.init("YOUR_PUBLIC_KEY"); // Apni Public Key yahan paste karein

// Line 35: Service ID aur Template ID
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
// Example: emailjs.send('service_abc123', 'template_xyz789', formData)
```

### Example:
```javascript
emailjs.init("abc123xyz789"); // Your Public Key
emailjs.send('service_gmail123', 'template_contact456', formData)
```

## Testing
1. Contact form ko test karein
2. Form submit karein
3. nevstatech@gmail.com par email check karein

## Important Notes
- Free plan mein 200 emails/month milte hain
- Production ke liye paid plan consider karein
- EmailJS credentials ko secure rakhein

