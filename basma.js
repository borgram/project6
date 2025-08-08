// ==================
// Dark Mode Toggle
// ==================
const darkMode = () => {
  const themeToggleBtns = document.querySelectorAll('#theme-toggle');

  // استرجاع الوضع من localStorage
  const theme = localStorage.getItem('theme');
  if (theme) {
    document.body.classList.add(theme);
  }

  const handleThemeToggle = () => {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light-mode');
    } else {
      localStorage.removeItem('theme');
      document.body.classList.remove('light-mode');
    }
  };

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', handleThemeToggle);
  });
};

// ==================
// Lazy Loading Images
// ==================
const lazyLoading = () => {
  const lazyImgs = document.querySelectorAll('.lazy');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('loading');
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  lazyImgs.forEach(img => {
    observer.observe(img);
  });
};

// ==================
// Mobile Navigation Toggle
// ==================
const mobileNav = () => {
  const headerBtn = document.querySelector('.header__bars');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  if (!headerBtn || !mobileNav) return;

  let isMobileNavOpen = false;

  headerBtn.addEventListener('click', () => {
    isMobileNavOpen = !isMobileNavOpen;
    mobileNav.style.display = isMobileNavOpen ? 'flex' : 'none';
    document.body.style.overflowY = isMobileNavOpen ? 'hidden' : 'auto';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      isMobileNavOpen = false;
      mobileNav.style.display = 'none';
      document.body.style.overflowY = 'auto';
    });
  });
};

// ==================
// استدعاء جميع الوظائف
// ==================
mobileNav();
darkMode();
lazyLoading();
document.addEventListener("DOMContentLoaded", function () {
  const lazyImages = document.querySelectorAll('img.lazy');

  const lazyLoad = (image) => {
    image.src = image.dataset.src;
    image.classList.remove('lazy');
    image.classList.remove('loading');
  };

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        lazyLoad(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });

  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });

  });


  document.addEventListener("DOMContentLoaded", function () {
    const lazyImages = document.querySelectorAll("img.lazy");

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => {
      imageObserver.observe(img);
    });
  });
