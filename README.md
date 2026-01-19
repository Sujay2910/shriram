# Shriram Gul - Organic Jaggery Website

A modern, attractive website for **Shriram Gul** - an organic jaggery (Gur) business based in Mathachiwadi, Phaltan, Satara, Maharashtra.

## Owner Information

- **Owner:** Pralhad Dashrath Nikam
- **Business:** Shriram Gul (श्रीराम गूळ)
- **Location:** Mathachiwadi, Tal. Phaltan, Dist. Satara, Maharashtra, India
- **Contact:** +91 7276709759

## Features

- Modern, responsive design with dark theme
- WhatsApp integration for easy ordering
- Image gallery section
- Video section for jaggery-making process
- Owner/About section with location map
- Customer testimonials
- FAQ accordion
- Mobile-friendly navigation
- Smooth scroll animations
- Gallery lightbox
- Backend API for order management
- Admin dashboard

## Project Structure

```
├── index.html          # Main website
├── admin.html          # Admin dashboard
├── styles.css          # All styles
├── script.js           # Frontend JavaScript
├── assets/
│   ├── logo.svg        # Square logo
│   ├── logo-full.svg   # Full logo with text
│   ├── favicon.svg     # Browser favicon
│   └── hero-jaggery.svg # Hero section illustration
├── backend/
│   ├── server.js       # Express API server
│   ├── package.json    # Backend dependencies
│   └── README.md       # API documentation
└── README.md           # This file
```

## Quick Start

### Frontend Only (No Backend)

Simply open `index.html` in a web browser. The website will work with WhatsApp ordering.

### With Backend

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. The API will be available at `http://localhost:3000`

5. Open `admin.html` in a browser to access the admin dashboard

## Configuration

### WhatsApp Number

Edit `script.js` and change the phone number:

```javascript
const BUSINESS_PHONE_E164 = "917276709759"; // Your WhatsApp number
```

### YouTube Video

In `index.html`, replace the YouTube video URL with your actual jaggery-making process video:

```html
<iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID" ...>
```

### Images

Replace the Unsplash placeholder images with your actual product and business photos for a more authentic look. Upload images to the `assets/` folder and update the image URLs in `index.html`.

## Products

1. **Organic Jaggery Blocks** - Classic Gur blocks with rich aroma
2. **Organic Jaggery Powder** - Fine granules, easy to mix
3. **Gift Packs / Bulk** - Festive gifting and wholesale

## Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Storage:** JSON files (can be upgraded to MongoDB/PostgreSQL)
- **Fonts:** Manrope (Google Fonts)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## Credits

- Fonts: [Google Fonts - Manrope](https://fonts.google.com/specimen/Manrope)
- Sample Images: [Unsplash](https://unsplash.com)

## License

All rights reserved. © 2026 Shriram Gul

---

Made with love for Pralhad Dashrath Nikam's organic jaggery business.
