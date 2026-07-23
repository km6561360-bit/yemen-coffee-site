// =============================================================
// Yemen Coffee — script.js
// =============================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ----- سنة الفوتر ----- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- تغيير شكل الشريط العلوي عند التمرير ----- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----- قائمة الجوال ----- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  const closeNav = () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  /* ----- سكرول ناعم لأي رابط داخلي (احتياطي) ----- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ----- كشف العناصر عند التمرير (Reveal on scroll) ----- */
  const revealTargets = document.querySelectorAll(
    '.product-card, .harvest-item, .gallery-item, .about-media, .about-text, .order-form, .order-intro, .contact-link, .section-title, .section-desc'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => observer.observe(el));

  /* ----- نموذج الطلب: تحويل تلقائي إلى واتساب ----- */
  const orderForm = document.getElementById('orderForm');
  const WHATSAPP_NUMBER = '967774187841';

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const product = document.getElementById('product').value;
      const quantity = document.getElementById('quantity').value.trim();
      const notes = document.getElementById('notes').value.trim();

      if (!name || !phone || !product || !quantity) {
        orderForm.reportValidity();
        return;
      }

      const lines = [
        'مرحباً ☕ Yemen Coffee،',
        'أرغب بتقديم طلب جديد:',
        '',
        `👤 الاسم: ${name}`,
        `📱 رقم الهاتف: ${phone}`,
        `☕ المنتج: ${product}`,
        `⚖️ الكمية: ${quantity} كجم`,
      ];

      if (notes) {
        lines.push(`📝 ملاحظات: ${notes}`);
      }

      const message = encodeURIComponent(lines.join('\n'));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

      window.open(url, '_blank', 'noopener');
      orderForm.reset();
      document.getElementById('quantity').value = 1;
    });
  }

});
