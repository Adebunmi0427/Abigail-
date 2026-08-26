# Portfolio Interactions - Integration Guide
**Production-Ready JavaScript for Portfolio & Landing Pages**

---

## 📋 Quick Start

### 1. **Add CSS & JavaScript to Your HTML**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
  
  <!-- Your existing CSS -->
  <link rel="stylesheet" href="styles.css">
  
  <!-- Portfolio companion CSS (required for animations and dark mode) -->
  <link rel="stylesheet" href="portfolio-styles.css">
</head>
<body>
  <!-- Your HTML content here -->
  
  <!-- Portfolio interactions JavaScript (load at end of body) -->
  <script src="portfolio-interactions.js"></script>
</body>
</html>
```

---

## 🎯 Feature 1: Smooth Scrolling for Anchor Links

**What it does:** Makes clicking anchor links scroll smoothly to sections instead of jumping instantly.

### HTML Attributes Required
```html
<!-- Navigation links -->
<a href="#about">About</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>

<!-- Target sections -->
<section id="about">About Me</section>
<section id="projects">My Projects</section>
<section id="contact">Contact Me</section>
```

**How it works:**
- Link `href="#about"` matches section `id="about"`
- JavaScript automatically detects and adds smooth scrolling
- No additional setup required!

**CSS Class Added Automatically:**
- `.active-link` - Added to the clicked link for styling

**Console Output:**
```
→ Scrolling to: #about
```

---

## 🎬 Feature 2: Scroll Animations (Fade-in, Slide-up, Slide-left)

**What it does:** Elements fade in or slide into view as user scrolls down the page.

### HTML Attributes Required

Add `data-animate` attribute to any element you want to animate:

```html
<!-- Fade-in animation -->
<div data-animate="fade-in">
  Content that fades in
</div>

<!-- Slide-up animation -->
<h2 data-animate="slide-up">
  This slides up from below
</h2>

<!-- Slide-left animation -->
<img data-animate="slide-left" src="photo.jpg" alt="Photo">
```

### Available Animation Types
- **`fade-in`** - Simple opacity change
- **`slide-up`** - Rises from bottom with fade
- **`slide-left`** - Enters from right with fade

### CSS Classes Added Automatically
- `.animated` - Added when animation plays
- `.animate-fade-in` - Applied with fade-in animation
- `.animate-slide-up` - Applied with slide-up animation
- `.animate-slide-left` - Applied with slide-left animation

### Timing
- Triggers when element comes into view (150px before viewport)
- Supports staggered delays for multiple elements
- Only animates once per element

### Example Implementation

```html
<section id="projects">
  <h2 data-animate="slide-up">Featured Projects</h2>
  
  <div class="project-grid">
    <div class="project-card" data-animate="fade-in">
      Project 1
    </div>
    <div class="project-card" data-animate="fade-in">
      Project 2
    </div>
    <div class="project-card" data-animate="fade-in">
      Project 3
    </div>
  </div>
</section>
```

### Console Output
```
→ Animating: slide-up for <h2>...</h2>
→ Animating: fade-in for <div class="project-card">...</div>
```

---

## 📝 Feature 3: Form Validation

**What it does:** Validates contact form fields in real-time and on submit.

### HTML Attributes Required

```html
<form id="contact-form">
  
  <!-- Name field -->
  <div class="form-group">
    <label for="name">Name</label>
    <input 
      type="text" 
      id="name"
      name="name" 
      placeholder="John Doe"
      required
    >
  </div>

  <!-- Email field -->
  <div class="form-group">
    <label for="email">Email</label>
    <input 
      type="email" 
      id="email"
      name="email" 
      placeholder="john@example.com"
      required
    >
  </div>

  <!-- Message field -->
  <div class="form-group">
    <label for="message">Message</label>
    <textarea 
      id="message"
      name="message" 
      placeholder="Your message..."
      required
    ></textarea>
  </div>

  <!-- Submit button -->
  <button type="submit">Send Message</button>
</form>
```

### Key Requirements
- Form **must** have `id="contact-form"`
- Inputs **must** have `name` attributes:
  - `name="name"` - For full name
  - `name="email"` - For email address
  - `name="message"` - For message textarea

### Validation Rules

| Field | Rules | Error Message |
|-------|-------|---------------|
| **name** | 2-50 characters, letters only | "Name must be 2-50 characters (letters only)" |
| **email** | Valid email format | "Please enter a valid email address" |
| **message** | 10-5000 characters | "Message must be 10-5000 characters" |

### CSS Classes Added Automatically
- `.input-error` - Red border when validation fails
- `.input-valid` - Green border after successful validation
- `.field-error` - Error message text below field
- `.form-message` - Success/error message container
- `.form-success` - Green message on successful submit
- `.form-error` - Red message on error

### Validation Behavior

1. **Real-time validation** (on blur - when user leaves field)
   - Shows error message if invalid
   - Clears error when corrected

2. **Form submission** (on submit button click)
   - Validates ALL fields
   - Prevents submission if any field invalid
   - Shows success message on valid submission
   - Auto-clears form after success

### Example with Custom Styling

```html
<style>
  input.input-error {
    border-color: #ef4444;
    background: rgba(239, 68, 68, 0.05);
  }

  input.input-valid {
    border-color: #10b981;
    background: rgba(16, 185, 129, 0.05);
  }

  .field-error {
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.5rem;
  }
</style>
```

### Console Output
```
📋 Validating form submission
✓ Form validation passed
✗ Form has validation errors
✗ Validation error for email: Please enter a valid email address
```

---

## 📱 Feature 4: Mobile Hamburger Menu Toggle

**What it does:** Shows/hides mobile navigation menu with animated hamburger icon.

### HTML Attributes Required

```html
<!-- Hamburger button (toggle) -->
<button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
  <span></span>
  <span></span>
  <span></span>
</button>

<!-- Navigation menu -->
<nav>
  <ul>
    <li><a href="#about">About</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
```

### Key Requirements
- Button **must** have class `menu-toggle`
- Button **must** have exactly **3 `<span>` elements** (for hamburger lines)
- Navigation **must** contain `<ul>` inside `<nav>`
- Optional: `aria-label` and `aria-expanded` for accessibility

### CSS Classes Added Automatically
- `.active` - Added to button when menu open (rotates hamburger icon)
- `.active` - Added to `nav ul` when menu open (shows dropdown)

### Automatic Behaviors
✓ Menu closes when a link is clicked
✓ Menu closes when clicking outside menu/button
✓ Menu closes when pressing Escape key
✓ Body scroll prevented when menu open
✓ Hamburger icon animates to X shape

### Display Rules
- Hidden on desktop (> 768px)
- Shows as button on mobile (≤ 768px)
- Adjust breakpoint by modifying CSS media query

### Example Full Header

```html
<header>
  <button class="menu-toggle" aria-label="Toggle menu">
    <span></span>
    <span></span>
    <span></span>
  </button>

  <nav>
    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
```

### Console Output
```
→ Menu opened
→ Menu closed
```

---

## 🌙 Feature 5: Dark Mode Toggle with Local Storage

**What it does:** Toggles between light and dark themes, saves preference to browser.

### HTML Attributes Required

```html
<!-- Dark mode toggle button -->
<button class="dark-mode-toggle" aria-label="Toggle dark mode">
  <i class="fas fa-moon"></i>
</button>
```

### Key Requirements
- Button **must** have class `dark-mode-toggle`
- Optional: Icon inside button changes automatically
- Optional: Use Font Awesome icons (`fas fa-moon`, `fas fa-sun`)

### Features
✓ Saves theme preference to localStorage (key: `portfolio-dark-mode`)
✓ Persists across page reloads
✓ Respects system dark mode preference on first visit
✓ Auto-detects system theme changes
✓ Updates icon based on current theme

### CSS Implementation
Dark mode uses CSS variable override:

```css
/* Light mode (default) */
:root {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
}

/* Dark mode - triggered by data-theme attribute */
html[data-theme='dark'] {
  --color-bg: #1a1a1a;
  --color-text: #ffffff;
}
```

### How It Works

1. **On page load:**
   - Checks localStorage for saved preference
   - If not found, checks system dark mode setting
   - Falls back to light mode

2. **On button click:**
   - Toggles theme
   - Saves to localStorage
   - Updates HTML `data-theme` attribute
   - Updates button icon

3. **On system theme change:**
   - Auto-applies new theme
   - Saves preference

### Example Implementation

```html
<header>
  <h1>My Portfolio</h1>
  <button class="dark-mode-toggle" aria-label="Toggle dark mode">
    <i class="fas fa-moon"></i>
  </button>
</header>

<style>
  /* All colors use CSS variables */
  body {
    background: var(--color-bg);
    color: var(--color-text);
  }

  a {
    color: var(--color-primary);
  }
</style>
```

### Console Output
```
→ Theme applied: dark
✓ Dark mode toggled to: light
```

### Icon Auto-Update
- **Light mode:** Shows moon icon (`fas fa-moon`)
- **Dark mode:** Shows sun icon (`fas fa-sun`)

---

## ⬆️ Feature 6: Scroll-to-Top Button

**What it does:** Appears when user scrolls down, clicking it smoothly scrolls back to top.

### HTML Attributes Required

```html
<!-- Scroll to top button (place near end of body) -->
<button class="scroll-to-top" aria-label="Scroll to top">
  <i class="fas fa-arrow-up"></i>
</button>
```

### Key Requirements
- Button **must** have class `scroll-to-top`
- Should be placed just before closing `</body>` tag
- Optional: Icon inside button (any icon works)

### Features
✓ Appears after scrolling 300px down
✓ Smooth animation back to top
✓ Uses requestAnimationFrame for optimal performance
✓ Prevents multiple simultaneous scrolls
✓ Hidden until page scrolled (not in tab order initially)
✓ Accessible via keyboard

### Configuration
To change when button appears, modify in JavaScript:
```javascript
const SCROLL_THRESHOLD = 300; // pixels
const SCROLL_SPEED = 10; // pixels per frame
```

### CSS Classes Added Automatically
- `.visible` - Added when scrolled past threshold
- Removed when at top of page

### Visual Behavior
- **Hidden** - When page scrolled less than 300px
- **Visible** - Fades in when scrolled past 300px
- **On hover** - Rises up slightly
- **On click** - Smoothly scrolls to top

### Example Implementation

```html
<body>
  <!-- Page content -->
  
  <!-- Scroll to top button -->
  <button class="scroll-to-top" aria-label="Scroll to top">
    ↑
  </button>

  <script src="portfolio-interactions.js"></script>
</body>
```

### Styling

```css
.scroll-to-top {
  position: fixed;
  bottom: 20px;
  right: 20px;
  opacity: 0;
  visibility: hidden;
  transition: all 300ms ease;
}

.scroll-to-top.visible {
  opacity: 1;
  visibility: visible;
}

.scroll-to-top:hover {
  transform: translateY(-4px);
}
```

### Console Output
```
↑ Scrolling to top
✓ Reached top of page
```

---

## 🔧 Complete HTML Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
  
  <link rel="stylesheet" href="portfolio-styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>

  <!-- HEADER WITH DARK MODE & HAMBURGER MENU -->
  <header>
    <h1>John Doe</h1>
    
    <button class="dark-mode-toggle" aria-label="Toggle dark mode">
      <i class="fas fa-moon"></i>
    </button>

    <button class="menu-toggle" aria-label="Toggle menu">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <!-- HOME SECTION -->
  <section id="home">
    <h1 data-animate="slide-up">Welcome to My Portfolio</h1>
    <p data-animate="fade-in">I'm a web developer and designer</p>
  </section>

  <!-- ABOUT SECTION -->
  <section id="about">
    <h2 data-animate="slide-up">About Me</h2>
    <p data-animate="fade-in">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </p>
  </section>

  <!-- PROJECTS SECTION -->
  <section id="projects">
    <h2 data-animate="slide-up">Featured Projects</h2>
    
    <div class="project-grid">
      <div class="project-card" data-animate="slide-left">
        <h3>Project 1</h3>
        <p>A modern web application built with vanilla JavaScript</p>
      </div>
      <div class="project-card" data-animate="slide-left">
        <h3>Project 2</h3>
        <p>Responsive landing page with smooth animations</p>
      </div>
      <div class="project-card" data-animate="slide-left">
        <h3>Project 3</h3>
        <p>Interactive portfolio with dark mode support</p>
      </div>
    </div>
  </section>

  <!-- CONTACT SECTION -->
  <section id="contact">
    <h2 data-animate="slide-up">Contact Me</h2>
    
    <form id="contact-form">
      <div class="form-group">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" placeholder="Your name">
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" placeholder="your@email.com">
      </div>

      <div class="form-group">
        <label for="message">Message</label>
        <textarea id="message" name="message" placeholder="Your message..."></textarea>
      </div>

      <button type="submit">Send Message</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer>
    <p>&copy; 2024 John Doe. All rights reserved.</p>
  </footer>

  <!-- SCROLL TO TOP BUTTON -->
  <button class="scroll-to-top" aria-label="Scroll to top">
    <i class="fas fa-arrow-up"></i>
  </button>

  <!-- SCRIPTS (load at end of body) -->
  <script src="portfolio-interactions.js"></script>
</body>
</html>
```

---

## 📊 Feature Checklist

Use this checklist to verify all features are properly set up:

- [ ] **CSS files linked** - `portfolio-styles.css` in `<head>`
- [ ] **JavaScript linked** - `portfolio-interactions.js` before `</body>`
- [ ] **Anchor links** - All nav links have `href="#section-id"`
- [ ] **Target sections** - Sections have matching `id="section-id"`
- [ ] **Animated elements** - Elements have `data-animate="animation-type"`
- [ ] **Contact form** - Form has `id="contact-form"`
- [ ] **Form fields** - Inputs have correct `name` attributes (name, email, message)
- [ ] **Hamburger button** - Has class `menu-toggle` with 3 `<span>` elements
- [ ] **Navigation** - `<nav>` contains `<ul>` with links
- [ ] **Dark mode button** - Has class `dark-mode-toggle`
- [ ] **Scroll-to-top button** - Has class `scroll-to-top`
- [ ] **Responsive meta tag** - `<meta name="viewport">` in `<head>`

---

## 🐛 Debugging

### Enable Console Logging
Open browser console (F12) to see debug messages:

```
✓ Initializing smooth scrolling
✓ Initializing scroll animations
✓ Initializing form validation
✓ Initializing mobile menu
✓ Initializing dark mode
✓ Initializing scroll-to-top button
════════════════════════════════════
✓ All features initialized successfully
```

### Common Issues

**Smooth scrolling not working:**
- Check anchor links have `href="#section-id"`
- Check sections have matching `id="section-id"`

**Animations not showing:**
- Add `data-animate="fade-in"` to elements
- Use valid animation types: `fade-in`, `slide-up`, `slide-left`
- Check CSS file is loaded

**Form not validating:**
- Ensure form has `id="contact-form"`
- Check inputs have correct `name` attributes
- Open console for validation errors

**Menu not toggling:**
- Verify button has class `menu-toggle`
- Check button has 3 `<span>` elements
- Ensure `<nav>` contains `<ul>`

**Dark mode not working:**
- Check button has class `dark-mode-toggle`
- Verify CSS uses CSS variables
- Check browser localStorage is enabled

---

## ♿ Accessibility Features

All features include accessibility support:

✓ **ARIA Labels** - Buttons have `aria-label` attributes
✓ **ARIA Expanded** - Menu button has `aria-expanded` state
✓ **Role Attributes** - Error messages have `role="alert"`
✓ **Focus Visible** - Keyboard navigation highlighted
✓ **Reduced Motion** - Respects `prefers-reduced-motion`
✓ **Semantic HTML** - Proper form structure
✓ **Color Contrast** - Meets WCAG standards
✓ **Keyboard Support** - All features work with keyboard

---

## 📱 Browser Support

✓ Chrome (latest)
✓ Firefox (latest)
✓ Safari (latest)
✓ Edge (latest)
✓ Mobile browsers

Uses modern APIs:
- `IntersectionObserver` - Scroll animations
- `localStorage` - Theme persistence
- `requestAnimationFrame` - Smooth scrolling
- `fetch` - Optional form submission

---

## 🚀 Performance Tips

1. **Load script at end of body** - Improves page load speed
2. **Defer heavy operations** - JavaScript runs after page render
3. **Use CSS animations** - Smoother than JavaScript animations
4. **Enable compression** - Gzip/Brotli for production
5. **Minimize CSS/JS** - Use production builds
6. **Lazy load images** - Add `loading="lazy"` attribute

---

## 📄 License & Credits

This code is production-ready and beginner-friendly. Feel free to modify and use in your projects!

**Questions?** Check the console logs for detailed debugging information.
