// ============================================
// CLOTHING BRAND — Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Initialization ---
  const applyTheme = (theme) => {
    const root = document.documentElement;
    const authVideo = document.getElementById('authPromoVideo');
    
    if (theme === 'dark') {
      root.classList.add('dark-theme');
      if (authVideo) authVideo.src = 'assets/images/logorotating2.mp4';
    } else {
      root.classList.remove('dark-theme');
      if (authVideo) authVideo.src = 'assets/images/logorotating.mp4';
    }
  };

  const currentTheme = localStorage.getItem('theme') || 'light';
  applyTheme(currentTheme);

  // --- Check Auth State ---
  const navAccountIcon = document.getElementById('navAccountIcon');
  if (navAccountIcon) {
    navAccountIcon.style.display = 'flex';
  }

  // --- Profile Dropdown Toggle ---
  const profileDropdown = document.getElementById('profileDropdown');
  if (profileDropdown && navAccountIcon) {
    navAccountIcon.addEventListener('click', (e) => {
      // Prevent redirect to SignInPage.html if we want to show dropdown
      // You can change this to only prevent if the user is already logged in
      // For now, let's always show dropdown on click
      e.preventDefault();
      profileDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!profileDropdown.contains(e.target)) {
        profileDropdown.classList.remove('active');
      }
    });

    // Close dropdown when hitting Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        profileDropdown.classList.remove('active');
      }
    });

    // Handle Profile link redirection
    const profileLink = document.getElementById('profileLink');
    if (profileLink) {
      profileLink.addEventListener('click', (e) => {
        const userSignedIn = localStorage.getItem('userSignedIn') === 'true';
        if (!userSignedIn) {
          e.preventDefault();
          window.location.href = 'SignInPage.html';
        }
      });
    }

    // Handle Settings link redirection
    const settingsLink = document.getElementById('settingsLink');
    if (settingsLink) {
      settingsLink.addEventListener('click', (e) => {
        // Redirection disabled for now to allow viewing the page
      });
    }

    // Direct access check for settings.html removed
  }

  // --- Mobile Menu Toggle ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Navbar Shadow on Scroll ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Newsletter Form ---
  const newsletterForm = document.getElementById('newsletterForm');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter__input');
      const email = emailInput.value.trim();

      if (!email || !email.includes('@')) {
        emailInput.style.borderColor = '#e74c3c';
        setTimeout(() => {
          emailInput.style.borderColor = '';
        }, 2000);
        return;
      }

      // Success feedback
      const btn = newsletterForm.querySelector('.newsletter__btn');
      const originalText = btn.textContent;
      btn.textContent = 'SUBSCRIBED ✓';
      btn.style.background = '#2d2d2d';
      emailInput.value = '';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
      }, 3000);
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Scroll Spy for Navbar Links ---
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.navbar__links a');

  if (sections.length > 0 && navItems.length > 0) {
    const scrollSpyOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(`#${currentId}`)) {
              link.classList.add('active');
            }
          });
        }
      });
    }, scrollSpyOptions);

    sections.forEach(section => {
      scrollSpyObserver.observe(section);
    });
  }

  // --- Auth Section ---
  const authSection = document.getElementById('auth');
  const authToggleLink = document.getElementById('authToggleLink');
  const authTitle = document.getElementById('authTitle');
  const authSubtitle = document.getElementById('authSubtitle');
  const authNameGroup = document.getElementById('authNameGroup');
  const authConfirmGroup = document.getElementById('authConfirmGroup');
  const forgotPasswordWrapper = document.getElementById('forgotPasswordWrapper');
  const authToggleText = document.getElementById('authToggleText');
  const authFormBtn = document.querySelector('.auth-section__btn');

  // Password Visibility Elements
  const passwordInput = document.getElementById('authPassword');
  const confirmPasswordInput = document.getElementById('authConfirmPassword');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPasswordBtn');

  // Checkbox Elements
  const rememberMeWrapper = document.getElementById('rememberMeWrapper');
  const termsWrapper = document.getElementById('termsWrapper');
  const authTerms = document.getElementById('authTerms');

  let isSignIn = true;

  if (authSection && authToggleLink) {
    // Toggle Sign In / Sign Up
    authToggleLink.addEventListener('click', (e) => {
      e.preventDefault();
      isSignIn = !isSignIn;
      updateAuthView();
    });

    function updateAuthView() {
      if (isSignIn) {
        authTitle.textContent = 'Sign In';
        authSubtitle.textContent = 'Welcome back to DUSK MNL';
        authNameGroup.style.display = 'none';
        authConfirmGroup.style.display = 'none';
        forgotPasswordWrapper.style.display = 'block';
        rememberMeWrapper.style.display = 'flex';
        termsWrapper.style.display = 'none';

        authFormBtn.textContent = 'Sign In';
        authToggleText.childNodes[0].nodeValue = "Don't have an account? ";
        authToggleLink.textContent = "Sign Up";

        if (confirmPasswordInput) confirmPasswordInput.removeAttribute('required');
        if (authTerms) authTerms.removeAttribute('required');
        hideAuthMessage();
      } else {
        authTitle.textContent = 'Create Account';
        authSubtitle.textContent = 'Join the DUSK MNL community';
        authNameGroup.style.display = 'flex';
        authConfirmGroup.style.display = 'flex';
        forgotPasswordWrapper.style.display = 'none';
        rememberMeWrapper.style.display = 'none';
        termsWrapper.style.display = 'flex';

        authFormBtn.textContent = 'Sign Up';
        authToggleText.childNodes[0].nodeValue = "Already have an account? ";
        authToggleLink.textContent = "Sign In";

        if (confirmPasswordInput) confirmPasswordInput.setAttribute('required', 'required');
        if (authTerms) authTerms.setAttribute('required', 'required');
        hideAuthMessage();
      }
    }

    // Toggle Password Visibility Logic
    function setupPasswordToggle(input, btn) {
      if (!input || !btn) return;
      btn.addEventListener('click', () => {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);

        // Update Icon path
        const svg = btn.querySelector('svg');
        if (type === 'text') {
          svg.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
        } else {
          svg.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
        }
      });
    }

    setupPasswordToggle(passwordInput, togglePasswordBtn);
    setupPasswordToggle(confirmPasswordInput, toggleConfirmPasswordBtn);

    // Auth Form Submission & Validation Logic
    const authForm = document.getElementById('authForm');
    const authMessage = document.getElementById('authMessage');

    function showAuthMessage(message, isError = true) {
      if (!authMessage) return;
      authMessage.textContent = message;
      authMessage.className = 'auth-section__message ' +
        (isError ? 'auth-section__message--error' : 'auth-section__message--success');
    }

    function hideAuthMessage() {
      if (!authMessage) return;
      authMessage.style.display = 'none';
      authMessage.className = 'auth-section__message';
    }

    if (authForm) {
      authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        hideAuthMessage();

        const email = document.getElementById('authEmail').value.trim();
        const password = document.getElementById('authPassword').value;
        const confirmPassword = confirmPasswordInput ? confirmPasswordInput.value : '';
        const name = document.getElementById('authName') ? document.getElementById('authName').value.trim() : '';

        // Basic Validation
        if (!email || !email.includes('@')) {
          showAuthMessage('Please enter a valid email address.');
          return;
        }

        if (password.length < 6) {
          showAuthMessage('Password must be at least 6 characters long.');
          return;
        }

        if (!isSignIn) {
          // Sign Up Specific Validation
          if (!name) {
            showAuthMessage('Please enter your full name.');
            return;
          }
          if (password !== confirmPassword) {
            showAuthMessage('Passwords do not match.');
            return;
          }
          if (authTerms && !authTerms.checked) {
            showAuthMessage('You must agree to the Terms & Conditions.');
            return;
          }

          // Mock successful Sign Up
          showAuthMessage('Account created successfully! Redirecting...', false);
          localStorage.setItem('userSignedIn', 'true');
        } else {
          // Sign In Specific Validation
          // Mocking a failed sign in for demonstration (e.g. invalid credentials)
          if (email !== 'test@example.com' || password !== 'password123') {
            showAuthMessage('Invalid email or password. Please try again.');
            return;
          }

          // Mock successful Sign In
          showAuthMessage('Signed in successfully! Redirecting...', false);
          localStorage.setItem('userSignedIn', 'true');
        }

        // Disable button during "redirect" delay
        authFormBtn.disabled = true;
        authFormBtn.textContent = 'Please wait...';
        setTimeout(() => {
          authFormBtn.disabled = false;
          authFormBtn.textContent = isSignIn ? 'Sign In' : 'Sign Up';
          authForm.reset();
          hideAuthMessage();
        }, 2000);
      });
    }
  }

  // ============================================
  // PRODUCT DETAILS LOGIC
  // ============================================

  // --- Product Tabs ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  if (tabBtns.length > 0 && tabPanes.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active from all
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        // Add active to clicked
        btn.classList.add('active');
        const targetId = 'tab-' + btn.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
      });
    });
  }

  // --- Color Swatches ---
  const swatches = document.querySelectorAll('.swatch');
  if (swatches.length > 0) {
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        swatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });
  }

  // --- Size Buttons ---
  const sizeBtns = document.querySelectorAll('.size-btn:not(.sold-out)');
  const selectedSizeLabel = document.getElementById('selectedSize');
  if (sizeBtns.length > 0) {
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (selectedSizeLabel) {
          selectedSizeLabel.textContent = btn.textContent;
        }
      });
    });
  }

  // --- Quantity Selector ---
  const qtyMinus = document.querySelector('.qty-btn.minus');
  const qtyPlus = document.querySelector('.qty-btn.plus');
  const qtyInput = document.querySelector('.qty-input');

  if (qtyMinus && qtyPlus && qtyInput) {
    qtyMinus.addEventListener('click', () => {
      let currentVal = parseInt(qtyInput.value);
      if (currentVal > 1) {
        qtyInput.value = currentVal - 1;
      }
    });

    qtyPlus.addEventListener('click', () => {
      let currentVal = parseInt(qtyInput.value);
      let maxVal = parseInt(qtyInput.getAttribute('max')) || 10;
      if (currentVal < maxVal) {
        qtyInput.value = currentVal + 1;
      }
    });

    // Handle manual input
    qtyInput.addEventListener('change', () => {
      let val = parseInt(qtyInput.value);
      let maxVal = parseInt(qtyInput.getAttribute('max')) || 10;
      if (isNaN(val) || val < 1) {
        qtyInput.value = 1;
      } else if (val > maxVal) {
        qtyInput.value = maxVal;
      }
    });
  }

  // --- Add to Cart Button Logic ---
  const addToCartBtn = document.querySelector('.add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      // 1. Get Product ID from URL
      const urlParams = new URLSearchParams(window.location.search);
      const productId = urlParams.get('id') || '1'; // Default to 1 if no ID

      // 2. Get Product Data (from the shared 'products' object defined later in main.js)
      const productData = products[productId];
      if (!productData) return;

      // 3. Get Selected Size
      const activeSizeBtn = document.querySelector('.size-btn.active');
      const selectedSize = activeSizeBtn ? activeSizeBtn.textContent : (document.getElementById('selectedSize') ? document.getElementById('selectedSize').textContent : 'S');

      // 4. Get Quantity
      const quantityInput = document.querySelector('.qty-input');
      const quantity = quantityInput ? parseInt(quantityInput.value) : 1;

      // 5. Build Cart Item
      const cartItem = {
        id: productId,
        title: productData.title,
        price: productData.price,
        image: productData.images[0],
        size: selectedSize,
        quantity: quantity
      };

      // 6. Add to Cart using Utility
      if (window.CartUtils) {
        window.CartUtils.addToCart(cartItem);
        window.CartUtils.showNotification('Added to your cart!');
        
        // Visual Feedback
        const originalText = addToCartBtn.textContent;
        addToCartBtn.textContent = 'ADDED TO CART ✓';
        addToCartBtn.classList.add('btn--success');
        addToCartBtn.disabled = true;

        setTimeout(() => {
          addToCartBtn.textContent = originalText;
          addToCartBtn.classList.remove('btn--success');
          addToCartBtn.disabled = false;
        }, 2000);
      }
    });
  }

  // --- Link Product Cards to Details Page ---
  const productCards = document.querySelectorAll('.product-card');
  if (productCards.length > 0) {
    productCards.forEach(card => {
      card.style.cursor = 'pointer';
      // Prevent click on inner buttons from triggering card click
      card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
          const productId = card.getAttribute('data-product-id');
          if (productId) {
            window.location.href = `product.html?id=${productId}`;
          } else {
            window.location.href = 'product.html';
          }
        }
      });
    });
  }

  // --- Collections Carousel ---
  const carouselTrack = document.querySelector('.carousel-track');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const nextBtn = document.querySelector('.carousel-nav.next');
  const prevBtn = document.querySelector('.carousel-nav.prev');
  const dots = Array.from(document.querySelectorAll('.dot'));

  if (slides.length > 0) {
    let currentSlideIndex = 0;
    let autoPlayInterval;

    const updateCarousel = (index) => {
      // Update slides
      slides.forEach(slide => slide.classList.remove('active'));
      slides[index].classList.add('active');

      // Update dots
      dots.forEach(dot => dot.classList.remove('active'));
      dots[index].classList.add('active');

      currentSlideIndex = index;
    };

    const nextSlide = () => {
      let index = (currentSlideIndex + 1) % slides.length;
      updateCarousel(index);
    };

    const prevSlide = () => {
      let index = (currentSlideIndex - 1 + slides.length) % slides.length;
      updateCarousel(index);
    };

    // Auto-play
    const startAutoPlay = () => {
      autoPlayInterval = setInterval(nextSlide, 6000);
    };

    const stopAutoPlay = () => {
      clearInterval(autoPlayInterval);
    };

    // Event Listeners
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        startAutoPlay(); // Reset timer
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        startAutoPlay(); // Reset timer
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        updateCarousel(index);
        stopAutoPlay();
        startAutoPlay(); // Reset timer
      });
    });

    startAutoPlay();
  }

  // ============================================
  // DYNAMIC PRODUCT LOADING
  // ============================================
  // Products data moved to js/products.js
  const products = window.DuskProducts || {};

  if (window.location.pathname.includes('product.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId && products[productId]) {
      const product = products[productId];
      let currentImgIndex = 0;

      // Update Title
      const titleEl = document.querySelector('.product-title');
      if (titleEl) titleEl.textContent = product.title;
      document.title = `${product.title} | DUSK MNL`;

      // Update Price
      const priceEl = document.querySelector('.product-price');
      if (priceEl) priceEl.textContent = product.price;

      // Update Image
      const imageEl = document.getElementById('mainProductImage');
      if (imageEl && product.images && product.images.length > 0) {
        imageEl.src = product.images[0];
      }

      // --- Gallery Arrows ---
      const prevImgBtn = document.querySelector('.gallery-arrow.prev');
      const nextImgBtn = document.querySelector('.gallery-arrow.next');

      if (prevImgBtn && nextImgBtn && imageEl && product.images.length > 1) {
        prevImgBtn.addEventListener('click', () => {
          currentImgIndex = (currentImgIndex - 1 + product.images.length) % product.images.length;
          imageEl.src = product.images[currentImgIndex];
        });

        nextImgBtn.addEventListener('click', () => {
          currentImgIndex = (currentImgIndex + 1) % product.images.length;
          imageEl.src = product.images[currentImgIndex];
        });
      } else if (prevImgBtn && nextImgBtn) {
        // Hide arrows if only one image
        prevImgBtn.style.display = 'none';
        nextImgBtn.style.display = 'none';
      }

      // Update Description
      const descTab = document.getElementById('tab-desc');
      if (descTab) {
        const p = descTab.querySelector('p');
        const ul = descTab.querySelector('ul');
        if (p) p.textContent = product.description;
        if (ul && product.features) {
          ul.innerHTML = product.features.map(f => `<li>${f}</li>`).join('');
        }
      }
    }
  }

});
