# Contact Form Setup - Email to nevstatech@gmail.com

Form submit hone par data `nevstatech@gmail.com` par jayega. Setup ke liye ye steps follow karein:

## Option 1: Web3Forms (Recommended - Simple & Free)

### Steps:
1. **Account Banayein**: https://web3forms.com par jayein
2. **Free Sign Up**: Email se sign up karein (free, no credit card)
3. **Access Key Lein**: Dashboard se apna Access Key copy karein
4. **Code Update**: `contact.js` file mein line 78 par:
   ```javascript
   const accessKey = 'YOUR_WEB3FORMS_ACCESS_KEY'; // Yahan apna access key paste karein
   ```
   Example: `const accessKey = 'abc123-def456-ghi789';`

### Benefits:
- ✅ Free (250 submissions/month)
- ✅ No backend needed
- ✅ Spam protection
- ✅ Works immediately after setup

---

## Option 2: Formspree (Alternative)

### Steps:
1. **Account Banayein**: https://formspree.io par jayein
2. **Free Sign Up**: Email se sign up karein
3. **New Form Banayein**: Dashboard se "New Form" click karein
4. **Email Set Karein**: `nevstatech@gmail.com` set karein
5. **Form ID Lein**: Form ID copy karein (example: `xvgwqkzy`)
6. **Code Update**: `contact.js` file mein:
   - Line 78-95 ko uncomment karein (Formspree section)
   - Line 97-108 ko comment karein (Web3Forms section)
   - Line 80 par Form ID update karein:
   ```javascript
   fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```

### Benefits:
- ✅ Free (50 submissions/month)
- ✅ Simple setup
- ✅ Email notifications

---

## Quick Setup (Web3Forms - 2 minutes)

1. Visit: https://web3forms.com
2. Enter your email: `nevstatech@gmail.com`
3. Click "Get Access Key"
4. Copy the access key
5. Open `contact.js`
6. Find line 78: `const accessKey = 'YOUR_WEB3FORMS_ACCESS_KEY';`
7. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key
8. Save the file
9. Test the form!

## Testing

1. Contact form ko open karein
2. Form fill karein
3. Submit karein
4. `nevstatech@gmail.com` par email check karein

## Important Notes

- **Web3Forms**: Free plan mein 250 submissions/month
- **Formspree**: Free plan mein 50 submissions/month
- Dono services spam protection provide karti hain
- Setup ke baad form immediately kaam karega

## Troubleshooting

Agar email nahi aa rahi:
1. Check karein ki access key/form ID sahi hai
2. Spam folder check karein
3. Console mein errors check karein (F12 press karein)
4. Web3Forms/Formspree dashboard mein submissions check karein

