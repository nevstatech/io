# Nevsta Technologies Website

A modern, responsive website for Nevsta Technologies - a marketing and software agency with an integrated admin dashboard.

## Features

### Frontend
- **Modern Homepage** with smooth scroll animations
- **Marketing Services Page** - Comprehensive digital marketing services
- **Software Services Page** - Software development solutions
- **About Page** - Company information and values
- **Contact Page** - Contact form and information
- **Responsive Design** - Works on all devices
- **Smooth Animations** - Scroll-triggered animations throughout

### Admin Dashboard
- **Secure Login** - Admin authentication system
- **CRM Dashboard** - Customer relationship management
- **Content Management** - Manage website content (Marketing & Software)
- **Analytics** - Charts and statistics
- **Project Management** - Track software projects
- **Marketing Management** - Campaign performance tracking
- **Settings** - General settings management

## Getting Started

### Installation

1. Simply open `index.html` in a web browser, or
2. Use a local server for best experience:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Admin Access

**Login Credentials:**
- Username: `inshaal_502231`
- Password: `nevstax_hubx502`

Access the admin panel at: `admin.html`

## File Structure

```
agentdash/
├── index.html              # Homepage
├── services-marketing.html # Marketing services page
├── services-software.html  # Software services page
├── about.html              # About page
├── contact.html            # Contact page
├── admin.html              # Admin login page
├── admin-dashboard.html    # Admin dashboard
│   ├── style.css          # Main website styles
│   └── admin.css          # Admin dashboard styles
├── 
│   ├── main.js            # Main website JavaScript
│   ├── admin.js           # Admin login JavaScript
│   └── admin-dashboard.js # Admin dashboard JavaScript
└── README.md              # This file
```

## Design Features

- **Color Theme**: Purple gradient theme (#6d40bd) matching Odoo-style design
- **Animations**: 
  - Fade-in effects
  - Slide-up animations on scroll
  - Parallax effects
  - Hover transitions
- **Responsive**: Mobile-first design that works on all screen sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript
- Chart.js (for admin dashboard charts)
- Font Awesome (icons)

## Customization

### Changing Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #6d40bd;
    --primary-dark: #5a2fa0;
    --accent-color: #a855f7;
}
```

### Adding Content
- Edit HTML files directly or
- Use the Admin Dashboard (Content Management section)

## Notes

- The admin dashboard uses localStorage/sessionStorage for demo purposes
- For production, integrate with a backend API
- Charts require Chart.js library (loaded via CDN)
- All animations are JavaScript based (no dependencies)

## License

© 2024 Nevsta Technologies. All rights reserved.

