// === FORM VALIDATION & USER-FRIENDLY MESSAGE ===

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let valid = true;
        const requiredFields = form.querySelectorAll("[required]");

        requiredFields.forEach((field) => {
            field.classList.remove("error");

            if (!field.value.trim()) {
                valid = false;
                field.classList.add("error");
            }
        });

        // If invalid
        if (!valid) {
            alert("Please fill in all the required fields before submitting.");
            return;
        }

        // If valid — display friendly success message
        const nameField = form.querySelector("[name='name']");
        const userName = nameField ? nameField.value : "User";

        form.innerHTML = `
            <div style="padding:20px;background:#f6f6f6;border-radius:8px;text-align:center;">
                <h2 style="margin-bottom:10px;color:#333;">Thank you, ${userName}!</h2>
                <p style="color:#555;">Your form has been received successfully. 
                We will get back to you shortly. (This is a demo validation message.)</p>
            </div>
        `;
    });
});

(function(){
  'use strict';
  document.addEventListener('DOMContentLoaded',() => {

    /* Smooth intersection fade-in for sections */
    const fadeElems = document.querySelectorAll('.fade-in');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }});
      }, { threshold: 0.12 });
      fadeElems.forEach(el => { el.classList.add('fade-in'); io.observe(el); });
    }

    /* Accordion: smooth height animation */
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        header.classList.toggle('active');
        const content = header.nextElementSibling;
        if (!content) return;
        if (content.style.maxHeight) {
          content.style.maxHeight = null;
          content.style.opacity = 0;
        } else {
          content.style.maxHeight = content.scrollHeight + 'px';
          content.style.opacity = 1;
        }
      });
    });

    /* Tabs: fade-in content */
    document.querySelectorAll('.tab-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const target = btn.dataset.target;
        if (!target) return;
        document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c=>{ c.classList.remove('active'); c.style.opacity = 0; });
        btn.classList.add('active');
        const content = document.querySelector(target);
        if (content) { content.classList.add('active'); content.style.transition = 'opacity 220ms ease'; content.style.opacity = 1; }
      });
    });

    /* Modal: backdrop + keyboard close */
    const modal = document.getElementById('modal');
    const openModal = document.querySelectorAll('[data-open-modal]');
    const closeModal = document.querySelectorAll('[data-close-modal]');
    openModal.forEach(btn=>btn.addEventListener('click', e=>{
      e.preventDefault();
      if (modal) modal.classList.add('open');
      document.documentElement.style.overflow = 'hidden';
    }));
    closeModal.forEach(btn=>btn.addEventListener('click', ()=>{ if (modal) modal.classList.remove('open'); document.documentElement.style.overflow = ''; }));
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) { modal.classList.remove('open'); document.documentElement.style.overflow = ''; } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal && modal.classList.contains('open')) { modal.classList.remove('open'); document.documentElement.style.overflow = ''; } });

    /* Lightbox / gallery */
    document.querySelectorAll('.lightbox-img').forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        const overlay = document.createElement('div');
        overlay.id = 'lightboxOverlay';
        overlay.innerHTML = '<img src="'+img.src+'" alt="'+(img.alt||'')+'">';
        overlay.addEventListener('click', () => overlay.remove());
        document.body.appendChild(overlay);
      });
    });

    /* Dynamic year & greeting */
    const yearEl = document.getElementById('copyright');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    const greetEl = document.getElementById('greeting');
    if (greetEl) {
      const h = new Date().getHours();
      greetEl.textContent = (h<12? 'Good morning' : (h<18? 'Good afternoon' : 'Good evening'));
    }

    /* Search filter */
    const s = document.getElementById('search');
    if (s) s.addEventListener('input', () => {
      const q = s.value.trim().toLowerCase();
      document.querySelectorAll('.search-item').forEach(item => {
        const txt = (item.textContent||'').toLowerCase();
        item.style.display = txt.includes(q) ? '' : 'none';
      });
    });

    /* Form validation helper */
    function validateForm(form){
      let ok = true;
      Array.from(form.querySelectorAll('[required]')).forEach(f=>{
        f.classList.remove('error');
        const v = (f.value||'').trim();
        if (!v) { f.classList.add('error'); ok = false; }
        if (f.type === 'email' && v) {
          const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!re.test(v)) { f.classList.add('error'); ok = false; }
        }
      });
      return ok;
    }

    /* Enquiry form behavior (personalized success) */
    const enquiry = document.getElementById('enquiry-form');
    if (enquiry) enquiry.addEventListener('submit', e=>{
      e.preventDefault();
      if (!validateForm(enquiry)) return;
      const nameField = enquiry.querySelector('input[name="name"], input#name');
      const name = (nameField && nameField.value) ? nameField.value.trim() : 'Friend';
      const success = document.createElement('div');
      success.className = 'form-success glass-card';
      success.innerHTML = `<h3>Thanks, ${escapeHtml(name)}!</h3><p>We've received your enquiry and will get back to you shortly.</p>`;
      enquiry.replaceWith(success);
    });

    /* Contact form submit */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) contactForm.addEventListener('submit', e=>{
      e.preventDefault();
      if (!validateForm(contactForm)) return;
      const fd = new FormData(contactForm);
      const parts = [];
      for (const [k,v] of fd.entries()) parts.push(`${k}: ${v}`);
      const subject = encodeURIComponent('Contact Form Submission');
      const body = encodeURIComponent(parts.join('\n'));
      const mailto = `mailto:?subject=${subject}&body=${body}`;
      // attempt mail client open
      window.location.href = mailto;
      // inline success fallback
      const name = fd.get('name') || 'Friend';
      const success = document.createElement('div');
      success.className = 'form-success glass-card';
      success.innerHTML = `<h3>Thanks, ${escapeHtml(name)}!</h3><p>Your message has been prepared for sending. If your mail client didn't open, copy the content below and send to help@communityaid.org</p><pre>${escapeHtml(parts.join('\n'))}</pre>`;
      contactForm.replaceWith(success);
    });

    /* simple escape */
    function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

    /* Smooth anchor scroll */
    document.addEventListener('click', (ev) => {
      const a = ev.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) { ev.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    }, {passive:true});

  }); // DOMContentLoaded

  /* Google Maps callback: premium styled map */
  window.initMap = function(){
    try{
      const el = document.getElementById('map');
      if (!el || typeof google === 'undefined') return;

      const center = { lat: -26.2041, lng: 28.0473 };
      const styles = [
        { elementType: 'geometry', stylers: [{ color: '#071025' }]},
        { elementType: 'labels.text.fill', stylers: [{ color: '#9aa8bf' }]},
        { elementType: 'labels.text.stroke', stylers: [{ color: '#071025' }]},
        { featureType: 'poi', stylers: [{ visibility: 'simplified' }]},
        { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#102035' }]},
        { featureType: 'water', stylers: [{ color: '#04273b' }]},
        { featureType: 'transit', stylers: [{ color: '#0a2230' }] }
      ];

      const map = new google.maps.Map(el, {
        center,
        zoom: 13,
        styles,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      const marker = new google.maps.Marker({
        position: center,
        map,
        title: 'Community Aid - Head Office'
      });

    }catch(e){ console.warn('initMap error', e); }
  };

})(); // IIFE
