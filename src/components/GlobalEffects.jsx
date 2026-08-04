import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GlobalEffects = () => {
  const location = useLocation();

  useEffect(() => {
    // Only run on public pages (not admin/student portals)
    if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/student')) return;

    const applyEffects = () => {
      // 1. Add scroll-reveal to all sections
      document.querySelectorAll('section').forEach((el, i) => {
        el.classList.add('reveal-up');
        el.style.transitionDelay = `${Math.min(i * 0.08, 0.5)}s`;
      });

      // 2. Add hover-card to all card-like divs (white/gray bg with rounded corners)
      document.querySelectorAll('div').forEach((el) => {
        const classes = el.className;
        if (
          typeof classes === 'string' &&
          (classes.includes('rounded-xl') || classes.includes('rounded-lg') || classes.includes('rounded-2xl')) &&
          (classes.includes('bg-white') || classes.includes('bg-gray-50') || classes.includes('bg-gray-800') || classes.includes('bg-gray-900')) &&
          classes.includes('p-') &&
          !classes.includes('hover-card') &&
          !el.closest('nav') &&
          !el.closest('footer') &&
          !el.closest('aside')
        ) {
          el.classList.add('hover-card');
        }
      });

      // 3. Add hover-btn to all buttons and links that look like buttons
      document.querySelectorAll('button, a').forEach((el) => {
        const classes = el.className;
        if (
          typeof classes === 'string' &&
          (classes.includes('bg-accent') || classes.includes('bg-primary') || classes.includes('rounded-lg') || classes.includes('rounded-md')) &&
          !classes.includes('hover-btn') &&
          !el.closest('nav') &&
          !el.closest('footer')
        ) {
          el.classList.add('hover-btn');
        }
      });

      // 4. Add hover-img-zoom to all image containers
      document.querySelectorAll('div').forEach((el) => {
        const hasImg = el.querySelector(':scope > img') !== null;
        const classes = el.className;
        if (
          hasImg &&
          typeof classes === 'string' &&
          (classes.includes('overflow-hidden') || classes.includes('rounded')) &&
          !classes.includes('hover-img-zoom')
        ) {
          el.classList.add('hover-img-zoom');
        }
      });

      // 5. Add reveal to headings for stagger effect
      document.querySelectorAll('h1, h2, h3').forEach((el, i) => {
        if (!el.closest('nav') && !el.closest('footer') && !el.classList.contains('reveal')) {
          el.classList.add('reveal');
          el.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`;
        }
      });

      // 6. Observe all reveal elements
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );

      document.querySelectorAll('.reveal, .reveal-up, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
        observer.observe(el);
      });

      return () => observer.disconnect();
    };

    // Small delay to let React render first
    const timer = setTimeout(applyEffects, 100);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
};

export default GlobalEffects;