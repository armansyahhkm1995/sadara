// PT Sadara Teknologi Indonesia — Shared UI & Conversion Logic

document.addEventListener('DOMContentLoaded', () => {
  // Apple-style Frosted Glass Scroll State for Transparent Navbar
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // Back-to-Top Button (Injected across all pages)
  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top-btn';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(toTop);

  const syncToTop = () => {
    toTop.classList.toggle('is-visible', window.scrollY > 320);
  };
  syncToTop();
  window.addEventListener('scroll', syncToTop, { passive: true });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Navigation Drawer (with Escape & click-outside close)
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('primaryNav');
  if (menuBtn && navLinks) {
    if (!navLinks.querySelector('.mobile-nav-cta')) {
      const mobileCta = document.createElement('a');
      mobileCta.href = 'contact-us.html';
      mobileCta.className = 'btn btn-primary mobile-nav-cta';
      mobileCta.textContent = 'Request Consultation';
      navLinks.appendChild(mobileCta);
    }

    const closeDrawer = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
    };

    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('is-open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
        closeDrawer();
        menuBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('is-open') && header && !header.contains(e.target)) {
        closeDrawer();
      }
    });
  }

  // Project Documentation Lightbox (Next / Previous / Keyboard)
  const gallery = document.getElementById('projectGallery');
  if (gallery) {
    const items = Array.from(gallery.querySelectorAll('.project-photo-item'));
    const photos = items.map((btn) => {
      const img = btn.querySelector('img');
      return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || 'Project photo' };
    });

    const backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Project documentation photo viewer');
    backdrop.innerHTML = `
      <div class="lightbox-dialog">
        <div class="lightbox-bar">
          <span id="lightboxCaption"></span>
          <div style="display:flex;align-items:center;gap:12px;">
            <span id="lightboxCounter" style="font-variant-numeric:tabular-nums;"></span>
            <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close photo viewer">&times;</button>
          </div>
        </div>
        <div class="lightbox-stage">
          <button type="button" class="lightbox-nav" id="lightboxPrev" aria-label="Previous photo">&#8592;</button>
          <img class="lightbox-img" id="lightboxImg" src="" alt="">
          <button type="button" class="lightbox-nav" id="lightboxNext" aria-label="Next photo">&#8594;</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const imgEl = document.getElementById('lightboxImg');
    const captionEl = document.getElementById('lightboxCaption');
    const counterEl = document.getElementById('lightboxCounter');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    let currentIndex = 0;
    let lastTrigger = null;

    const renderPhoto = (index) => {
      currentIndex = (index + photos.length) % photos.length;
      const item = photos[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      captionEl.textContent = item.alt;
      counterEl.textContent = `${currentIndex + 1} / ${photos.length}`;
    };

    const openLightbox = (index, trigger) => {
      lastTrigger = trigger;
      renderPhoto(index);
      backdrop.classList.add('is-open');
      closeBtn.focus();
    };

    const closeLightbox = () => {
      backdrop.classList.remove('is-open');
      if (lastTrigger) lastTrigger.focus();
    };

    items.forEach((btn, idx) => {
      btn.addEventListener('click', () => openLightbox(idx, btn));
    });

    prevBtn.addEventListener('click', () => renderPhoto(currentIndex - 1));
    nextBtn.addEventListener('click', () => renderPhoto(currentIndex + 1));
    closeBtn.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!backdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderPhoto(currentIndex - 1);
      if (e.key === 'ArrowRight') renderPhoto(currentIndex + 1);
    });
  }

  // Dynamic Service Templates for B2B Consultation Form
  const serviceTemplates = {
    'study-research': {
      value: 'Consulting Services - Study & Research',
      template: 'Scope: Study & Research (e.g., Social Economic Mapping / Baseline Study / Stakeholder Mapping)\nSite Location:\nTarget Timeline:\nKey Objectives:'
    },
    'strategic-advisory': {
      value: 'Consulting Services - Strategic Study & Policy Advisory',
      template: 'Scope: Strategic Study & Policy Advisory (e.g., Feasibility Study / ESG Advisory / CSR Masterplan)\nSite Location:\nTarget Timeline:\nKey Objectives:'
    },
    'program-assistance': {
      value: 'Consulting Services - PROPER / CSR Program Assistance',
      template: 'Scope: Program Assistance & Implementation Support (e.g., PROPER Assistance / CSR Execution / M&E)\nSite Location:\nTarget PROPER Rating / Program:\nTarget Timeline:'
    },
    'capacity-building': {
      value: 'Consulting Services - Capacity Building',
      template: 'Scope: Capacity Building (e.g., Technical Training / Leadership / CSR / Certification Prep)\nNumber of Participants:\nLocation (On-site / Jakarta):\nTarget Timeline:'
    },
    'simulator': {
      value: 'Industrial - Heavy Equipment Simulator',
      template: 'Scope: Heavy Equipment Simulator\nEquipment Type(s) (e.g., Excavator, Dump Truck, Dozer):\nNumber of Units / Site Location:\nTarget Timeline:'
    },
    'automation': {
      value: 'Industrial - Automation (SCADA / PLC / IIoT)',
      template: 'Scope: Industrial Automation (SCADA / PLC / IIoT)\nExisting System / Brand (if any):\nFacility Type & Site Location:\nTarget Timeline:'
    },
    'industrial-software': {
      value: 'Industrial - Industrial Software',
      template: 'Scope: Industrial Software (APM / Digital Twin / Alarm Management)\nCurrent Telemetry / Historian Setup:\nSite Location:\nTarget Timeline:'
    },
    'thermal-solution': {
      value: 'Industrial - Thermal Solution',
      template: 'Scope: Thermal Solution (Burner System / Heat Exchanger / Combustion)\nEquipment Capacity / Fuel Type:\nSite Location:\nTarget Timeline:'
    },
    'security-safety': {
      value: 'Industrial - Physical, Safety & Cyber Security',
      template: 'Scope: Physical, Safety & Cyber Security (Fire & Gas Control / Gas Cloud Imaging / OT-IT Security)\nFacility Type & Site Location:\nTarget Timeline:'
    }
  };

  // B2B Qualification Form Handler (WhatsApp + Gmail)
  const form = document.getElementById('sadaraInquiryForm');
  if (form) {
    const serviceSelect = document.getElementById('leadService');
    const notesArea = document.getElementById('leadNotes');
    const statusEl = document.getElementById('formStatus');
    let userEditedNotes = false;

    if (notesArea) {
      notesArea.addEventListener('input', () => {
        userEditedNotes = notesArea.value.trim().length > 0;
      });
    }

    const applyTemplateByValue = (selectedValue, force = false) => {
      if (!notesArea) return;
      const entry = Object.values(serviceTemplates).find((item) => item.value === selectedValue);
      if (entry && (force || !userEditedNotes)) {
        notesArea.value = entry.template;
      }
    };

    // Pre-select service & template from URL ?service=<key>
    const params = new URLSearchParams(window.location.search);
    const serviceKey = params.get('service');
    if (serviceKey && serviceTemplates[serviceKey] && serviceSelect) {
      serviceSelect.value = serviceTemplates[serviceKey].value;
      applyTemplateByValue(serviceSelect.value, true);
    }

    if (serviceSelect) {
      serviceSelect.addEventListener('change', () => {
        applyTemplateByValue(serviceSelect.value, false);
      });
    }

    const getPayload = () => {
      const nameInput = document.getElementById('leadName');
      const companyInput = document.getElementById('leadCompany');
      const name = nameInput.value.trim();
      const company = companyInput.value.trim();
      const role = document.getElementById('leadRole').value.trim();
      const contactEl = document.getElementById('leadContact');
      const contact = contactEl ? contactEl.value.trim() : '';
      const service = serviceSelect ? serviceSelect.value : '-';
      const notes = notesArea ? notesArea.value.trim() : '-';

      if (!name || !company) {
        if (statusEl) {
          statusEl.textContent = 'Please fill in your Name and Company / Organization before sending.';
          statusEl.style.color = '#b91c1c';
        }
        (!name ? nameInput : companyInput).focus();
        return null;
      }

      return [
        'Dear PT. SADARA TEKNOLOGI INDONESIA Team,',
        '',
        'I would like to discuss a potential collaboration with you. Kindly find my information below:',
        '',
        `Name: ${name}`,
        `Company/Organization: ${company}`,
        `Position: ${role || '-'}`,
        `Work Email / Phone: ${contact || '-'}`,
        `Service Required: ${service}`,
        `Project/Business Needs: ${notes || '-'}`,
        '',
        'Thank you. I look forward to your response.'
      ].join('\n');
    };

    const waBtn = document.getElementById('sendViaWa');
    const emailBtn = document.getElementById('sendViaEmail');

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const text = getPayload();
        if (!text) return;
        if (statusEl) {
          statusEl.textContent = 'Opening WhatsApp with your structured project brief...';
          statusEl.style.color = '#0f766e';
        }
        window.open('https://wa.me/628114317019?text=' + encodeURIComponent(text), '_blank', 'noopener');
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const text = getPayload();
        if (!text) return;
        if (statusEl) {
          statusEl.textContent = 'Opening Gmail compose with your structured project brief...';
          statusEl.style.color = '#0f766e';
        }
        const subject = encodeURIComponent('B2B Consultation Request - PT Sadara Teknologi Indonesia');
        const body = encodeURIComponent(text);
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=info@sadarateknologi.com&su=${subject}&body=${body}`, '_blank', 'noopener');
      });
    }
  }
});
