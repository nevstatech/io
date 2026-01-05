// Contact Form Email Handler - Sends form data to nevstatech@gmail.com

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) {
        console.error('Contact form not found');
        return;
    }
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formMessage = document.getElementById('formMessage');
        const submitButton = this.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        formMessage.classList.remove('show');
        
        // Get form values
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');
        
        // Validate fields exist
        if (!nameField || !emailField || !subjectField || !messageField) {
            formMessage.classList.add('show');
            formMessage.style.background = 'rgba(239, 68, 68, 0.2)';
            formMessage.style.color = '#ef4444';
            formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Form fields not found. Please refresh the page.';
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            return;
        }
        
        // Get form data
        const formData = {
            name: nameField.value.trim(),
            email: emailField.value.trim(),
            subject: subjectField.value.trim(),
            message: messageField.value.trim()
        };
        
        // Validate required fields
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            formMessage.classList.add('show');
            formMessage.style.background = 'rgba(239, 68, 68, 0.2)';
            formMessage.style.color = '#ef4444';
            formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fill in all fields.';
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            formMessage.classList.add('show');
            formMessage.style.background = 'rgba(239, 68, 68, 0.2)';
            formMessage.style.color = '#ef4444';
            formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter a valid email address.';
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            return;
        }
        
        // Prepare email body
        const emailBody = `
New Contact Form Submission

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}

---
This email was sent from the contact form on your website.
        `.trim();
        
        // Send email using Web3Forms API (simple and free)
        // Get your access key from: https://web3forms.com (free, no credit card needed)
        const accessKey = 'YOUR_WEB3FORMS_ACCESS_KEY'; // Replace with your Web3Forms access key
        
        // Alternative: Using Formspree (also simple)
        // Uncomment below and comment Web3Forms section if you prefer Formspree
        /*
        fetch('https://formspree.io/f/YOUR_FORM_ID', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                subject: formData.subject,
                message: formData.message,
                _replyto: formData.email,
                _to: 'nevstatech@gmail.com'
            })
        })
        */
        
        // Using Web3Forms
        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                access_key: accessKey,
                subject: `Contact Form: ${formData.subject}`,
                from_name: formData.name,
                email: formData.email,
                message: emailBody,
                to_email: 'nevstatech@gmail.com'
            })
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.success) {
                // Success
                formMessage.classList.add('show');
                formMessage.style.background = 'rgba(16, 185, 129, 0.2)';
                formMessage.style.color = '#10b981';
                formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you for your message! We will get back to you soon.';
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.classList.remove('show');
                }, 5000);
            } else {
                throw new Error(data.message || 'Failed to send email');
            }
        })
        .catch(function(error) {
            // Error
            console.error('Form submission error:', error);
            formMessage.classList.add('show');
            formMessage.style.background = 'rgba(239, 68, 68, 0.2)';
            formMessage.style.color = '#ef4444';
            formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Sorry, there was an error sending your message. Please try again later or contact us directly at nevstatech@gmail.com';
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.remove('show');
            }, 5000);
        })
        .finally(function() {
            // Reset button
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
        });
    });
});

