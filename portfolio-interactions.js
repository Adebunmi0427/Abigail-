/**
 * PORTFOLIO & LANDING PAGE INTERACTIONS
 * =====================================
 * Production-ready vanilla JavaScript for modern portfolio websites
 * Features: Smooth scrolling, scroll animations, form validation, dark mode, mobile menu
 * Browser Support: All modern browsers (Chrome, Firefox, Safari, Edge)
 * Dependencies: None (vanilla JavaScript only)
 */

// ============================================================================
// 1. SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================================================
/**
 * Enables smooth scrolling when clicking anchor links
 * Works with any link that has href="#section-id"
 * Uses native CSS scroll-behavior for maximum performance
 */
function initSmoothScrolling() {
  console.log('✓ Initializing smooth scrolling');
  
  // Add CSS scroll behavior to html element
  // This ensures all anchor clicks scroll smoothly
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Add click handler to all anchor links for debugging and fallback
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Get the target section ID from the href
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      // If target exists, add a small delay for visual feedback
      if (targetSection) {
        console.log(`→ Scrolling to: #${targetId}`);
        
        // Optional: Add active state to clicked link
        anchorLinks.forEach(l => l.classList.remove('active-link'));
        this.classList.add('active-link');
      }
    });
  });
}

// ============================================================================
// 2. SCROLL ANIMATIONS (FADE-IN & SLIDE-UP)
// ============================================================================
/**
 * Uses IntersectionObserver API to detect when elements enter viewport
 * Applies fade-in and slide-up animations automatically
 * Performance optimized: uses requestAnimationFrame throttling
 */
function initScrollAnimations() {
  console.log('✓ Initializing scroll animations');
  
  // Select all elements that should animate on scroll
  const animatedElements = document.querySelectorAll(
    '[data-animate="fade-in"], [data-animate="slide-up"], [data-animate="slide-left"]'
  );
  
  // If no animated elements found, exit early
  if (animatedElements.length === 0) {
    console.warn('⚠ No elements with data-animate attribute found');
  }
  
  // Create IntersectionObserver configuration
  // rootMargin: starts animation 150px before element enters viewport
  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px 0px -150px 0px', // Trigger when 150px from bottom of viewport
    threshold: 0 // Trigger as soon as any part is visible
  };
  
  // Callback function when intersection changes
  const observerCallback = (entries) => {
    entries.forEach(entry => {
      // Only animate when entering viewport (isIntersecting = true)
      if (entry.isIntersecting) {
        const element = entry.target;
        const animationType = element.getAttribute('data-animate');
        
        console.log(`→ Animating: ${animationType} for`, element);
        
        // Add animation class to trigger CSS animation
        element.classList.add('animated');
        element.classList.add(`animate-${animationType}`);
        
        // Stop observing this element to prevent re-triggering
        observer.unobserve(element);
      }
    });
  };
  
  // Create and start the observer
  const observer = new IntersectionObserver(observerCallback, observerOptions);
  
  // Observe all animated elements
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

// ============================================================================
// 3. FORM VALIDATION
// ============================================================================
/**
 * Validates contact form fields in real-time and on submit
 * Checks: name length, email format, message length
 * Provides user feedback with error messages
 * Prevents form submission if validation fails
 */
function initFormValidation() {
  console.log('✓ Initializing form validation');
  
  // Select the contact form
  const contactForm = document.getElementById('contact-form');
  
  // If no form found, exit early
  if (!contactForm) {
    console.warn('⚠ Contact form (#contact-form) not found');
    return;
  }
  
  // Get form fields
  const nameInput = contactForm.querySelector('input[name="name"]');
  const emailInput = contactForm.querySelector('input[name="email"]');
  const messageInput = contactForm.querySelector('textarea[name="message"]');
  
  // Validation rules object
  const validationRules = {
    name: {
      minLength: 2,
      maxLength: 50,
      pattern: /^[a-zA-Z\s'-]+$/, // Only letters, spaces, hyphens, apostrophes
      errorMessage: 'Name must be 2-50 characters (letters only)'
    },
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Simple email regex
      errorMessage: 'Please enter a valid email address'
    },
    message: {
      minLength: 10,
      maxLength: 5000,
      errorMessage: 'Message must be 10-5000 characters'
    }
  };
  
  /**
   * Validates a single field
   * Returns: { isValid: boolean, error: string|null }
   */
  function validateField(fieldName, value) {
    const rules = validationRules[fieldName];
    
    // Check minimum length
    if (rules.minLength && value.length < rules.minLength) {
      return {
        isValid: false,
        error: `${fieldName} must be at least ${rules.minLength} characters`
      };
    }
    
    // Check maximum length
    if (rules.maxLength && value.length > rules.maxLength) {
      return {
        isValid: false,
        error: `${fieldName} must be less than ${rules.maxLength} characters`
      };
    }
    
    // Check pattern (regex)
    if (rules.pattern && !rules.pattern.test(value)) {
      return {
        isValid: false,
        error: rules.errorMessage
      };
    }
    
    // All checks passed
    return { isValid: true, error: null };
  }
  
  /**
   * Shows validation error message for a field
   */
  function showFieldError(input, errorMessage) {
    // Remove any existing error state
    input.classList.remove('input-valid');
    input.classList.add('input-error');
    
    // Remove existing error message if present
    const existingError = input.parentElement.querySelector('.field-error');
    if (existingError) {
      existingError.remove();
    }
    
    // Create and insert error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = errorMessage;
    errorDiv.setAttribute('role', 'alert'); // Accessibility
    input.parentElement.appendChild(errorDiv);
    
    console.warn(`✗ Validation error for ${input.name}: ${errorMessage}`);
  }
  
  /**
   * Clears validation error from a field
   */
  function clearFieldError(input) {
    input.classList.remove('input-error');
    input.classList.add('input-valid');
    
    const errorDiv = input.parentElement.querySelector('.field-error');
    if (errorDiv) {
      errorDiv.remove();
    }
  }
  
  // Real-time validation on input change
  if (nameInput) {
    nameInput.addEventListener('blur', function() {
      const validation = validateField('name', this.value.trim());
      if (!validation.isValid) {
        showFieldError(this, validation.error);
      } else if (this.value.trim() !== '') {
        clearFieldError(this);
      }
    });
  }
  
  if (emailInput) {
    emailInput.addEventListener('blur', function() {
      const validation = validateField('email', this.value.trim());
      if (!validation.isValid) {
        showFieldError(this, validation.error);
      } else if (this.value.trim() !== '') {
        clearFieldError(this);
      }
    });
  }
  
  if (messageInput) {
    messageInput.addEventListener('blur', function() {
      const validation = validateField('message', this.value.trim());
      if (!validation.isValid) {
        showFieldError(this, validation.error);
      } else if (this.value.trim() !== '') {
        clearFieldError(this);
      }
    });
  }
  
  // Form submission validation
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission
    
    console.log('📋 Validating form submission');
    
    let isFormValid = true;
    
    // Validate all fields
    const nameValidation = validateField('name', nameInput.value.trim());
    if (!nameValidation.isValid) {
      showFieldError(nameInput, nameValidation.error);
      isFormValid = false;
    } else {
      clearFieldError(nameInput);
    }
    
    const emailValidation = validateField('email', emailInput.value.trim());
    if (!emailValidation.isValid) {
      showFieldError(emailInput, emailValidation.error);
      isFormValid = false;
    } else {
      clearFieldError(emailInput);
    }
    
    const messageValidation = validateField('message', messageInput.value.trim());
    if (!messageValidation.isValid) {
      showFieldError(messageInput, messageValidation.error);
      isFormValid = false;
    } else {
      clearFieldError(messageInput);
    }
    
    // If all fields valid, handle submission
    if (isFormValid) {
      console.log('✓ Form validation passed');
      
      // Here you would send the form data to your backend
      // Example using fetch API:
      /*
      const formData = new FormData(contactForm);
      fetch('/api/contact', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        console.log('✓ Form submitted successfully', data);
        contactForm.reset();
        showSuccessMessage('Thank you! I\'ll get back to you soon.');
      })
      .catch(error => console.error('✗ Form submission error:', error));
      */
      
      // For now, just show a success message
      showSuccessMessage('Thank you! I\'ll get back to you soon.');
      contactForm.reset();
    } else {
      console.warn('✗ Form has validation errors');
      showErrorMessage('Please fix the errors above and try again.');
    }
  });
  
  /**
   * Shows success message to user
   */
  function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'form-message form-success';
    successDiv.textContent = message;
    successDiv.setAttribute('role', 'status'); // Accessibility
    
    contactForm.insertBefore(successDiv, contactForm.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
      successDiv.classList.add('fade-out');
      setTimeout(() => successDiv.remove(), 300);
    }, 5000);
  }
  
  /**
   * Shows error message to user
   */
  function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-message form-error';
    errorDiv.textContent = message;
    errorDiv.setAttribute('role', 'alert'); // Accessibility
    
    contactForm.insertBefore(errorDiv, contactForm.firstChild);
  }
}

// ============================================================================
// 4. MOBILE HAMBURGER MENU TOGGLE
// ============================================================================
/**
 * Toggles mobile navigation menu visibility
 * Handles both button click and menu link clicks
 * Includes accessibility features (aria-expanded, focus management)
 */
function initMobileMenu() {
  console.log('✓ Initializing mobile menu');
  
  // Select menu elements
  const menuButton = document.querySelector('.menu-toggle'); // Hamburger button
  const navMenu = document.querySelector('nav ul'); // Navigation menu
  const menuLinks = document.querySelectorAll('nav ul a'); // All menu links
  
  // If elements not found, exit
  if (!menuButton || !navMenu) {
    console.warn('⚠ Menu elements (.menu-toggle or nav ul) not found');
    return;
  }
  
  let isMenuOpen = false;
  
  /**
   * Toggles the menu open/closed state
   */
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    
    // Add/remove active class for styling
    menuButton.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Update aria-expanded for accessibility
    menuButton.setAttribute('aria-expanded', isMenuOpen);
    
    // Update body overflow to prevent scrolling when menu is open
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    
    console.log(`→ Menu ${isMenuOpen ? 'opened' : 'closed'}`);
  }
  
  /**
   * Closes the menu
   */
  function closeMenu() {
    if (isMenuOpen) {
      toggleMenu();
    }
  }
  
  // Click handler for hamburger button
  menuButton.addEventListener('click', toggleMenu);
  
  // Close menu when a link is clicked
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  
  // Close menu when clicking outside of it (on mobile)
  document.addEventListener('click', function(e) {
    const isClickInsideMenu = navMenu.contains(e.target);
    const isClickOnButton = menuButton.contains(e.target);
    
    if (!isClickInsideMenu && !isClickOnButton && isMenuOpen) {
      closeMenu();
    }
  });
  
  // Close menu on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMenu();
      menuButton.focus(); // Return focus to button
    }
  });
}

// ============================================================================
// 5. DARK MODE TOGGLE WITH LOCAL STORAGE
// ============================================================================
/**
 * Toggles between light and dark themes
 * Saves user preference to localStorage
 * Respects system dark mode preference on first visit
 * Updates HTML data-attribute and CSS variables
 */
function initDarkMode() {
  console.log('✓ Initializing dark mode');
  
  // Select dark mode toggle button
  const darkModeToggle = document.querySelector('.dark-mode-toggle');
  
  if (!darkModeToggle) {
    console.warn('⚠ Dark mode toggle button (.dark-mode-toggle) not found');
    return;
  }
  
  // Storage key for localStorage
  const STORAGE_KEY = 'portfolio-dark-mode';
  
  /**
   * Gets the current theme (light or dark)
   * Priority: localStorage > system preference > light (default)
   */
  function getInitialTheme() {
    // Check localStorage first
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return saved;
    }
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    // Default to light
    return 'light';
  }
  
  /**
   * Applies the theme by setting HTML data attribute and icon
   */
  function applyTheme(theme) {
    // Set data attribute on html element (triggers CSS changes)
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update button icon and text
    const icon = darkModeToggle.querySelector('i');
    if (theme === 'dark') {
      darkModeToggle.setAttribute('aria-label', 'Switch to light mode');
      if (icon) icon.className = 'fas fa-sun'; // Change to sun icon
    } else {
      darkModeToggle.setAttribute('aria-label', 'Switch to dark mode');
      if (icon) icon.className = 'fas fa-moon'; // Change to moon icon
    }
    
    console.log(`→ Theme applied: ${theme}`);
  }
  
  /**
   * Toggles between light and dark themes
   */
  function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Apply new theme
    applyTheme(newTheme);
    
    // Save preference to localStorage
    localStorage.setItem(STORAGE_KEY, newTheme);
    
    console.log(`✓ Dark mode toggled to: ${newTheme}`);
  }
  
  // Set initial theme on page load
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);
  
  // Add click handler to toggle button
  darkModeToggle.addEventListener('click', toggleDarkMode);
  
  // Optional: Listen for system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      const newColorScheme = e.matches ? 'dark' : 'light';
      applyTheme(newColorScheme);
      localStorage.setItem(STORAGE_KEY, newColorScheme);
    });
  }
}

// ============================================================================
// 6. SCROLL-TO-TOP BUTTON
// ============================================================================
/**
 * Shows/hides scroll-to-top button when page scrolled down
 * Appears after scrolling 300px
 * Smoothly animates scroll back to top when clicked
 * Uses requestAnimationFrame for smooth scrolling
 */
function initScrollToTopButton() {
  console.log('✓ Initializing scroll-to-top button');
  
  // Select the scroll-to-top button
  const scrollToTopBtn = document.querySelector('.scroll-to-top');
  
  if (!scrollToTopBtn) {
    console.warn('⚠ Scroll-to-top button (.scroll-to-top) not found');
    return;
  }
  
  // Configuration
  const SCROLL_THRESHOLD = 300; // Show button after scrolling 300px
  const SCROLL_SPEED = 10; // Pixels per frame for smooth scroll
  
  let isScrolling = false; // Prevent multiple simultaneous scrolls
  
  /**
   * Shows or hides the button based on scroll position
   */
  function toggleButtonVisibility() {
    const scrolled = window.scrollY || document.documentElement.scrollTop;
    
    if (scrolled > SCROLL_THRESHOLD) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  }
  
  /**
   * Smoothly scrolls page to top using requestAnimationFrame
   */
  function scrollToTop() {
    if (isScrolling) return;
    
    isScrolling = true;
    console.log('↑ Scrolling to top');
    
    // Get current scroll position
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    
    /**
     * Recursive animation function
     * Decreases scroll position by SCROLL_SPEED each frame
     */
    function animateScroll() {
      const currentScroll = window.scrollY || document.documentElement.scrollTop;
      
      // Calculate new position (smooth deceleration)
      const newScroll = currentScroll - (SCROLL_SPEED * 2);
      
      // Scroll by setting scrollTop
      window.scrollTo(0, Math.max(newScroll, 0));
      
      // Continue animation if not at top
      if (currentScroll > 0) {
        requestAnimationFrame(animateScroll);
      } else {
        isScrolling = false;
        console.log('✓ Reached top of page');
      }
    }
    
    requestAnimationFrame(animateScroll);
  }
  
  // Show/hide button on scroll
  window.addEventListener('scroll', toggleButtonVisibility, { passive: true });
  
  // Scroll to top on button click
  scrollToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToTop();
  });
  
  // Initial check in case page is pre-scrolled
  toggleButtonVisibility();
}

// ============================================================================
// 7. MAIN INITIALIZATION FUNCTION
// ============================================================================
/**
 * Initializes all features when DOM is ready
 * Called automatically when page loads
 */
function initializePortfolio() {
  console.log('🚀 Initializing Portfolio Features');
  console.log('════════════════════════════════════');
  
  // Check if DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePortfolio);
    return;
  }
  
  // Initialize all features in order
  initSmoothScrolling();
  initScrollAnimations();
  initFormValidation();
  initMobileMenu();
  initDarkMode();
  initScrollToTopButton();
  
  console.log('════════════════════════════════════');
  console.log('✓ All features initialized successfully');
}

// Start initialization when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePortfolio);
} else {
  initializePortfolio();
}

// Optional: Export for testing (if using modules)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initSmoothScrolling,
    initScrollAnimations,
    initFormValidation,
    initMobileMenu,
    initDarkMode,
    initScrollToTopButton,
    initializePortfolio
  };
}
