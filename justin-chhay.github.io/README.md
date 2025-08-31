# Justin Chhay - Developer Portfolio & Blog

A modern, responsive developer portfolio and blog website featuring a custom cursor, dark/light mode toggle, and New York Times-inspired typography.

## ✨ Features

### 🎨 Design & UI
- **Custom Cursor**: Interactive cursor with hover effects and smooth following animation
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **New York Times Typography**: Professional serif and sans-serif font combination
- **Responsive Design**: Mobile-first approach with smooth animations
- **Modern Layout**: Clean, professional design with attention to detail

### 📄 Portfolio Sections
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **About Me**: Personal introduction with skills and technologies
- **Resume**: Comprehensive work experience, education, and skills
- **Contact**: Contact form and social media links

### 📝 Blog Features
- **Featured Posts**: Highlighted articles with rich previews
- **Category Filtering**: Filter posts by development, design, career, and tools
- **Newsletter Subscription**: Email signup with form validation
- **Reading Time**: Estimated reading time for each post
- **Social Sharing**: Ready for social media integration
- **Search Ready**: Infrastructure for search functionality

### 🚀 Technical Features
- **Vanilla JavaScript**: No framework dependencies for fast loading
- **CSS Grid & Flexbox**: Modern layout techniques
- **Intersection Observer**: Smooth scroll animations and view tracking
- **Local Storage**: Theme preference persistence
- **Performance Optimized**: Lightweight and fast loading
- **SEO Ready**: Semantic HTML structure

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript ES6+**: Modern JavaScript features and APIs
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Noto Serif and Inter font families

## 📁 Project Structure

```
justin-chhay.github.io/
├── index.html          # Main portfolio page
├── blog.html           # Blog listing page
├── styles.css          # Main stylesheet
├── blog.css           # Blog-specific styles
├── script.js          # Main JavaScript functionality
├── blog.js            # Blog-specific JavaScript
└── README.md          # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/justin-chhay/justin-chhay.github.io.git
   cd justin-chhay.github.io
   ```

2. **Open in browser**
   - Double-click `index.html` to open in your default browser
   - Or use a local server for development:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using Live Server (VS Code extension)
   # Right-click index.html and select "Open with Live Server"
   ```

3. **View the website**
   - Main portfolio: `http://localhost:8000/index.html`
   - Blog page: `http://localhost:8000/blog.html`

## 🎨 Customization

### Colors and Theme
Edit CSS custom properties in `styles.css`:
```css
:root {
    --accent-primary: #2563eb;    /* Primary blue */
    --accent-secondary: #1e40af;  /* Darker blue */
    --bg-primary: #ffffff;        /* Light background */
    --text-primary: #1a1a1a;      /* Dark text */
    /* ... more variables */
}
```

### Content Updates
1. **Personal Information**: Update content in `index.html`
2. **Resume Details**: Modify the resume section with your experience
3. **Blog Posts**: Add new posts to `blog.html`
4. **Social Links**: Update contact information and social media URLs

### Adding New Blog Posts
```html
<article class="post-card" data-category="development">
    <div class="post-image">
        <i class="fas fa-your-icon"></i>
    </div>
    <div class="post-content">
        <div class="post-meta">
            <span class="date">Your Date</span>
            <span class="read-time">X min read</span>
        </div>
        <h3>Your Post Title</h3>
        <p>Your post description...</p>
        <div class="post-tags">
            <span class="tag">Tag1</span>
            <span class="tag">Tag2</span>
        </div>
        <a href="#" class="read-more">Read More →</a>
    </div>
</article>
```

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🔧 Development

### CSS Architecture
- **CSS Custom Properties**: For theming and consistency
- **Mobile-First**: Responsive design approach
- **BEM-like Naming**: Consistent class naming convention
- **Component-Based**: Modular CSS structure

### JavaScript Features
- **ES6+ Syntax**: Modern JavaScript features
- **Module Pattern**: Organized code structure
- **Event Delegation**: Efficient event handling
- **Intersection Observer**: Performance-optimized animations

### Performance Optimizations
- **Minimal Dependencies**: Only essential external resources
- **Optimized Images**: Placeholder icons instead of heavy images
- **Efficient Animations**: CSS transforms and opacity
- **Lazy Loading Ready**: Infrastructure for image lazy loading

## 🚀 Deployment

### GitHub Pages
1. Fork or clone this repository
2. Enable GitHub Pages in repository settings
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io`

### Other Hosting Options
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **Firebase Hosting**: Google's hosting platform
- **Traditional Web Hosting**: Upload files via FTP

## 📝 Content Management

### Blog Integration Ideas
- **Headless CMS**: Contentful, Strapi, or Ghost
- **Markdown**: Static site generators like Jekyll or Hugo
- **API Integration**: Custom backend or services like Notion API

### Contact Form Integration
- **Formspree**: Simple form handling service
- **Netlify Forms**: Built-in form processing
- **Custom Backend**: Node.js/PHP server integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

Justin Chhay - [your-email@example.com](mailto:your-email@example.com)

Project Link: [https://github.com/justin-chhay/justin-chhay.github.io](https://github.com/justin-chhay/justin-chhay.github.io)

## 🙏 Acknowledgments

- **Font Awesome** for the icon library
- **Google Fonts** for typography
- **CSS Grid Garden** and **Flexbox Froggy** for layout inspiration
- **New York Times** for typography and design inspiration

---

**Made with ❤️ and modern web technologies**
