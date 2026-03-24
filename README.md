# TeleCare Nigeria Healthcare Website

A comprehensive healthcare website with organized folder structure, responsive design, and dropdown navigation menus.

## Project Structure

```
health-care/
├── index.html                          # Main home page
├── pages/                              # All service pages
│   ├── doctor.html                    # Doctor services
│   ├── licensed-practical-nurse.html   # LPN services
│   ├── carer.html                     # Care assistant services
│   ├── primary-care.html              # Primary care services
│   ├── weight-management.html         # Weight management program
│   ├── mental-health.html             # Mental health services
│   ├── diabetes-management.html       # Diabetes management program
│   ├── hypertension-management.html   # Hypertension management program
│   ├── autism-management.html         # Autism spectrum support program (NEW)
│   ├── specialty-wellness-management.html  # Specialty & wellness services
│   └── contact.html                   # Contact page
├── styles/                             # CSS stylesheets
│   └── styles.css                     # External CSS (shared across all pages)
└── js/                                # JavaScript files
    └── navigation.js                  # Dropdown navigation and scroll functionality
```

## Navigation Structure

The website features a dropdown navigation system with the following menu:

1. **Home** - Links to index.html

2. **Medical/Clinical Assistant** (Dropdown)
   - Doctor
   - Licensed Practical Nurse

3. **Personal Care Assistant** (Dropdown)
   - Care Assistant

4. **Services** (Dropdown)
   - Primary Care
   - Weight Management
   - Mental Health
   - Diabetes Management
   - Hypertension Management
   - Autism Spectrum Support
   - Specialty & Wellness

5. **Contact** - Contact page

## Features

### Navigation

- **Responsive dropdown menus** - Hover or click to reveal sub-menu items
- **Easy navigation** - All pages link to each other seamlessly
- **Active state indicators** - Current page is highlighted in the menu
- **Mobile-friendly** - Navigation adapts to smaller screens

### Styling

- **Centralized CSS** - Single `styles.css` file serves all pages
- **Consistent design** - All pages use the same design system
- **Color scheme** - Professional healthcare branding with blue and teal colors
- **Animations** - Smooth transitions and hover effects

### JavaScript

- **Dropdown functionality** - Click or hover to open/close dropdowns
- **Scroll effects** - Header shadow appears on scroll
- **Form handling** - Contact form submission
- **Smooth scrolling** - Anchor links scroll smoothly

## How to Use

1. **Access the website** - Open `index.html` in your web browser
2. **Navigate using menus** - Use the top navigation menu to access different sections
3. **Responsive design** - The website works on desktop, tablet, and mobile devices

## Pages Overview

### Medical/Clinical Services

- **Doctor Services** - Professional medical consultations, prescriptions, and monitoring
- **Licensed Practical Nurse** - Patient care, health monitoring, post-operative care

### Personal Care Services

- **Care Assistant Services** - Daily living support, hygiene assistance, meal preparation

### Wellness Programs

- **Primary Care** - Family healthcare, immunizations, health screenings
- **Weight Management** - Nutrition planning, fitness programs, behavioral coaching
- **Mental Health** - Therapy, counseling, psychiatric care
- **Diabetes Management** - Blood sugar monitoring, medication management, education
- **Hypertension Management** - Blood pressure control, medication, lifestyle changes
- **Autism Spectrum Support** - Behavioral therapy, speech/language, occupational therapy
- **Specialty & Wellness** - Pediatric care, women's health, geriatric care, wellness programs

### Contact

- Contact information, contact form, FAQ section

## Linking Information

All internal links use relative paths for easy project portability:

- From `index.html` → pages: `pages/doctor.html`
- From pages → index.html: `../index.html`
- From pages → other pages: `doctor.html` (same folder)
- CSS and JS files: use `../styles/styles.css` and `../js/navigation.js`

## Colors & Design

- **Primary Blue**: #0B3D91
- **Secondary Blue**: #1565C0
- **Accent Teal**: #00ACC1
- **Orange/Gold**: #FF9800, #FFC107
- **Dark Text**: #0D1B3E
- **Light Background**: #F4F8FF

## Mobile Responsiveness

The website is fully responsive with breakpoints for:

- Desktop (1280px and above)
- Tablet (768px and above)
- Mobile (below 768px)

## Future Enhancements

- Add more healthcare services as needed
- Integrate with online booking system
- Add patient testimonials with images
- Implement member portal login
- Add appointment scheduling system
- Blog section for health tips

---

**Version**: 1.0  
**Last Updated**: 2026  
**Website**: TeleCare Nigeria - Your Health, Our Priority
