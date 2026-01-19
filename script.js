/**
 * Shriram Gul site script
 * - Mobile nav toggle
 * - Header elevation on scroll
 * - WhatsApp + Call CTAs
 * - Prefilled WhatsApp message from form
 * - Gallery lightbox
 * - Smooth scroll
 * - Backend API integration (optional)
 */

// ============ Configuration ============
// Replace with your actual WhatsApp number (country code, no +, no spaces)
const BUSINESS_PHONE_E164 = "919730969545";
const BUSINESS_DISPLAY_NAME = "Shriram Gul(Sachin Nikam)";

// Backend API URL (set to empty string if not using backend)
const API_URL = ""; // e.g., "http://localhost:3000/api"

// ============ Utility Functions ============
function qs(sel, root = document) {
  return root.querySelector(sel);
}

function qsa(sel, root = document) {
  return root.querySelectorAll(sel);
}

function buildWhatsAppUrl(phoneE164, text) {
  const msg = encodeURIComponent(text.trim());
  return `https://wa.me/${phoneE164}?text=${msg}`;
}

function buildDefaultMessage() {
  return `नमस्कार ${BUSINESS_DISPLAY_NAME},
मला ऑर्गेनिक गूळ ऑर्डर करायचा आहे.
कृपया आजची किंमत आणि डिलिव्हरी तपशील शेअर करा.

Hello ${BUSINESS_DISPLAY_NAME}, I want to order organic jaggery. Please share today's price and delivery details.`;
}

// ============ Header Elevation ============
function setupHeaderElevation() {
  const header = qs(".site-header");
  if (!header) return;
  
  const onScroll = () => {
    header.dataset.elevate = window.scrollY > 8 ? "true" : "false";
  };
  
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// ============ Mobile Navigation ============
function setupMobileNav() {
  const btn = qs(".nav-toggle");
  const links = qs("#nav-links");
  if (!btn || !links) return;

  const close = () => {
    btn.setAttribute("aria-expanded", "false");
    links.dataset.open = "false";
  };

  const open = () => {
    btn.setAttribute("aria-expanded", "true");
    links.dataset.open = "true";
  };

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    expanded ? close() : open();
  });

  links.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  document.addEventListener("click", (e) => {
    if (!links.dataset.open || links.dataset.open === "false") return;
    const within = e.target.closest(".nav");
    if (!within) close();
  });
}

// ============ CTA Links ============
function setupCTAs() {
  const wa = qs("#whatsappLink");
  const call = qs("#callLink");

  if (wa) {
    wa.href = buildWhatsAppUrl(BUSINESS_PHONE_E164, buildDefaultMessage());
    wa.target = "_blank";
  }

  if (call) {
    call.href = `tel:+${BUSINESS_PHONE_E164}`;
  }
}

// ============ Order Form ============
function setupOrderForm() {
  const form = qs("#orderForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const city = String(fd.get("city") || "").trim();
    const pincode = String(fd.get("pincode") || "").trim();
    const product = String(fd.get("product") || "").trim();
    const qty = String(fd.get("qty") || "").trim();
    const note = String(fd.get("note") || "").trim();

    // If backend is configured, also save to database
    if (API_URL) {
      try {
        await fetch(`${API_URL}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            phone: '', // Can be collected separately
            city,
            pincode,
            product,
            quantity: qty,
            notes: note
          })
        });
      } catch (error) {
        console.log('Backend not available, continuing with WhatsApp');
      }
    }

    // Build WhatsApp message
    const lines = [
      `नमस्कार ${BUSINESS_DISPLAY_NAME}, मला ऑर्गेनिक गूळ ऑर्डर करायचा आहे.`,
      `Hello ${BUSINESS_DISPLAY_NAME}, I want to order organic jaggery.`,
      ``,
      name ? `नाव / Name: ${name}` : "",
      city ? `शहर / City: ${city}` : "",
      pincode ? `पिनकोड / Pincode: ${pincode}` : "",
      product ? `उत्पादन / Product: ${product}` : "",
      qty ? `प्रमाण / Quantity: ${qty}` : "",
      note ? `टीप / Note: ${note}` : "",
      ``,
      `कृपया किंमत, पॅकिंग पर्याय आणि डिलिव्हरी टाइमलाइन शेअर करा.`,
      `Please share price, packing options, and delivery timeline.`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(BUSINESS_PHONE_E164, lines.join("\n"));
    window.open(url, "_blank", "noopener");
  });
}

// ============ Gallery Lightbox ============
function setupGallery() {
  const galleryItems = qsa('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      
      // Create lightbox
      const lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = `
        <div class="lightbox-backdrop"></div>
        <div class="lightbox-content">
          <img src="${img.src.replace('w=400', 'w=1200').replace('w=800', 'w=1200')}" alt="${img.alt}" />
          <button class="lightbox-close" aria-label="Close">&times;</button>
        </div>
      `;
      
      // Add styles
      lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 200ms ease;
      `;
      
      const backdrop = lightbox.querySelector('.lightbox-backdrop');
      backdrop.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
      `;
      
      const content = lightbox.querySelector('.lightbox-content');
      content.style.cssText = `
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
      `;
      
      const lightboxImg = lightbox.querySelector('img');
      lightboxImg.style.cssText = `
        max-width: 100%;
        max-height: 90vh;
        border-radius: 12px;
        box-shadow: 0 25px 80px rgba(0, 0, 0, 0.5);
      `;
      
      const closeBtn = lightbox.querySelector('.lightbox-close');
      closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 36px;
        cursor: pointer;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
      `;
      
      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';
      
      // Close handlers
      const closeLightbox = () => {
        lightbox.remove();
        document.body.style.overflow = '';
      };
      
      backdrop.addEventListener('click', closeLightbox);
      closeBtn.addEventListener('click', closeLightbox);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
      }, { once: true });
    });
  });
}

// ============ Smooth Scroll ============
function setupSmoothScroll() {
  qsa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      
      const target = qs(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ============ Year in Footer ============
function setupYear() {
  const el = qs("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

// ============ Scroll Animations ============
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Elements to animate
  const animatedElements = qsa('.card, .step, .quote, .feature, .gallery-item');
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 500ms ease ${index * 50}ms, transform 500ms ease ${index * 50}ms`;
    observer.observe(el);
  });
}

// ============ Video Lazy Load ============
function setupVideoLazyLoad() {
  const videoWrapper = qs('.video-wrapper iframe');
  if (!videoWrapper) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const iframe = entry.target;
        if (iframe.dataset.src) {
          iframe.src = iframe.dataset.src;
        }
        observer.unobserve(iframe);
      }
    });
  }, { threshold: 0.1 });
  
  // Move src to data-src for lazy loading
  if (videoWrapper.src && !videoWrapper.src.includes('about:blank')) {
    // Keep video loaded as is for now
  }
}

// ============ Counter Animation ============
function animateCounters() {
  const stats = qsa('.stat-num');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        const match = text.match(/^(\d+)/);
        
        if (match) {
          const target = parseInt(match[1]);
          const suffix = text.replace(match[1], '');
          let current = 0;
          const increment = target / 30;
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = target + suffix;
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(current) + suffix;
            }
          }, 30);
        }
        
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  stats.forEach(stat => observer.observe(stat));
}

// ============ Language Toggle ============
function setupLanguageToggle() {
  const langToggle = qs('#langToggle');
  if (!langToggle) return;
  
  // Get saved language or default to English
  let currentLang = localStorage.getItem('shriram_lang') || 'en';
  
  // Apply saved language on load
  applyLanguage(currentLang);
  updateToggleUI(currentLang);
  
  langToggle.addEventListener('click', (e) => {
    const clickedOption = e.target.closest('.lang-option');
    if (!clickedOption) {
      // Toggle between languages
      currentLang = currentLang === 'en' ? 'mr' : 'en';
    } else {
      currentLang = clickedOption.dataset.lang;
    }
    
    applyLanguage(currentLang);
    updateToggleUI(currentLang);
    localStorage.setItem('shriram_lang', currentLang);
  });
}

function updateToggleUI(lang) {
  const options = qsa('.lang-option');
  options.forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

function applyLanguage(lang) {
  // Update HTML lang attribute
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang === 'mr' ? 'mr' : 'en');
  
  // Find all elements with data-en and data-mr attributes
  const translatableElements = qsa('[data-en][data-mr]');
  
  translatableElements.forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) {
      // Preserve any child elements (like icons)
      const childElements = el.querySelectorAll('*');
      if (childElements.length === 0) {
        el.textContent = text;
      } else {
        // If element has children, only update text nodes
        const walker = document.createTreeWalker(
          el,
          NodeFilter.SHOW_TEXT,
          null,
          false
        );
        
        let node;
        let firstTextNode = null;
        while (node = walker.nextNode()) {
          if (node.textContent.trim() && !firstTextNode) {
            firstTextNode = node;
            break;
          }
        }
        
        if (firstTextNode) {
          // Check if this is a direct child text node
          const directText = Array.from(el.childNodes).find(
            n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
          );
          if (directText) {
            directText.textContent = text;
          } else {
            el.textContent = text;
          }
        }
      }
    }
  });
  
  // Update page title
  if (lang === 'mr') {
    document.title = 'श्रीराम गूळ | सेंद्रिय गूळ फलटण';
  } else {
    document.title = 'Shriram Gul | Organic Jaggery from Phaltan';
  }
}

// ============ Initialize Everything ============
document.addEventListener('DOMContentLoaded', () => {
  setupHeaderElevation();
  setupMobileNav();
  setupCTAs();
  setupOrderForm();
  setupYear();
  setupSmoothScroll();
  setupGallery();
  setupVideoLazyLoad();
  setupLanguageToggle();
  
  // Delay animations slightly for better UX
  setTimeout(() => {
    setupScrollAnimations();
    animateCounters();
  }, 100);
});

// Also run on load for any async content
window.addEventListener('load', () => {
  // Re-initialize gallery in case images loaded late
  setupGallery();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    BUSINESS_PHONE_E164,
    BUSINESS_DISPLAY_NAME,
    buildWhatsAppUrl,
    buildDefaultMessage
  };
}
