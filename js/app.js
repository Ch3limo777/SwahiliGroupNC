/* ==========================================================================
   SWAHILI COMMUNITY GROUP OF NORTH CAROLINA (SCGNC)
   Main Application Logic
   ========================================================================== */

// Global Toast Manager
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '<i class="fas fa-check-circle" style="color: var(--primary-400);"></i>';
  if (type === 'error') icon = '<i class="fas fa-exclamation-circle" style="color: #ef4444;"></i>';
  if (type === 'gold') icon = '<i class="fas fa-star" style="color: var(--accent-gold-400);"></i>';

  toast.innerHTML = `
    ${icon}
    <div style="flex: 1;">${message}</div>
    <button style="color: rgba(255,255,255,0.6); font-size: 0.875rem;" onclick="this.parentElement.remove()">&times;</button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Modal Controllers
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modals when clicking overlay
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Escape key closes open modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
  // Cmd+K or Ctrl+K opens global search
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    openModal('search-modal');
    document.getElementById('global-search-input')?.focus();
  }
});

// Application Initialization
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Theme Switcher
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const savedTheme = localStorage.getItem('scgnc_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('scgnc_theme', newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'gold');
    });
  }

  // 2. Initialize Mobile Navigation
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // Close menu when clicking nav links
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  // 3. Render Leadership Grid
  const leadershipContainer = document.getElementById('leadership-grid-container');
  if (leadershipContainer) {
    leadershipContainer.innerHTML = SCGNC_DATA.committee.map(leader => `
      <div class="leader-card">
        <div class="leader-avatar">${leader.initials}</div>
        <h3 class="leader-name">${leader.name}</h3>
        <span class="leader-role">${leader.role}</span>
        <p style="font-size: 0.875rem; color: var(--neutral-600); margin: 0.75rem 0 1.25rem 0;">${leader.bio}</p>
        <div class="leader-contact-list">
          ${leader.phone !== 'Contact via Email' ? `
            <a href="tel:${leader.phone.replace(/[^0-9]/g, '')}" class="leader-contact-link">
              <i class="fas fa-phone-alt" style="color: var(--primary-600);"></i> ${leader.phone}
            </a>
          ` : ''}
          <a href="mailto:${leader.email}" class="leader-contact-link">
            <i class="fas fa-envelope" style="color: var(--accent-gold-600);"></i> ${leader.email}
          </a>
        </div>
      </div>
    `).join('');
  }

  // 4. Render Document Vault
  const docTableBody = document.getElementById('doc-table-body');
  if (docTableBody) {
    const renderDocs = (docs) => {
      docTableBody.innerHTML = docs.map(doc => `
        <tr>
          <td>
            <div class="doc-title-cell">
              <div class="doc-icon"><i class="fas fa-file-pdf"></i></div>
              <div>
                <strong style="font-size: 1rem; color: var(--neutral-900);">${doc.title}</strong>
                <p style="font-size: 0.8125rem; color: var(--neutral-500); margin-top: 0.2rem;">${doc.description}</p>
              </div>
            </div>
          </td>
          <td><span class="badge-tag badge-gold">${doc.category}</span></td>
          <td><span style="font-size: 0.875rem; font-family: var(--font-mono);">${doc.size}</span></td>
          <td>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn btn-sm btn-outline" onclick="previewDocument('${doc.id}')">
                <i class="fas fa-eye"></i> View
              </button>
              <button class="btn btn-sm btn-primary" onclick="downloadDocument('${doc.title}', '${doc.downloadUrl}')">
                <i class="fas fa-download"></i> Download
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    };

    renderDocs(SCGNC_DATA.documents);

    // Document Search Filter
    const docSearch = document.getElementById('doc-search-input');
    if (docSearch) {
      docSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = SCGNC_DATA.documents.filter(d => 
          d.title.toLowerCase().includes(query) || 
          d.category.toLowerCase().includes(query) ||
          d.description.toLowerCase().includes(query)
        );
        renderDocs(filtered);
      });
    }
  }

  // 5. Render Events Grid with Authentic Vector Icons & Styling
  const eventsContainer = document.getElementById('events-grid-container');
  if (eventsContainer) {
    eventsContainer.innerHTML = SCGNC_DATA.events.map(event => `
      <div class="event-card">
        <div class="event-image-box" style="background: linear-gradient(135deg, var(--primary-900), var(--primary-700)); display: flex; align-items: center; justify-content: center; color: var(--accent-gold-400); font-size: 3.5rem;">
          <i class="${event.icon || 'fas fa-calendar-check'}"></i>
          <div class="event-date-badge">
            <div class="month">${event.month}</div>
            <div class="day">${event.day}</div>
          </div>
        </div>
        <div class="event-body">
          <div class="event-meta">
            <span><i class="fas fa-clock" style="color: var(--accent-gold-600);"></i> ${event.time}</span>
            <span><i class="fas fa-map-marker-alt" style="color: var(--accent-terracotta);"></i> ${event.location.split(',')[0]}</span>
          </div>
          <h3 class="event-title">${event.title}</h3>
          <p style="font-size: 0.875rem; color: var(--neutral-600); margin-bottom: 1.25rem;">${event.description}</p>
          <div class="event-actions">
            <button class="btn btn-sm btn-gold" onclick="openRSVPModal('${event.id}')" style="flex: 1;">
              <i class="fas fa-ticket-alt"></i> RSVP Free
            </button>
            <button class="btn btn-sm btn-outline" onclick="addToCalendar('${event.id}')" title="Add to Calendar">
              <i class="far fa-calendar-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // 6. Render Gallery Grid or Empty State
  const galleryContainer = document.getElementById('gallery-grid-container');
  const galleryFilterTabs = document.querySelector('.gallery-filter-tabs');

  if (galleryContainer) {
    const renderGallery = (items) => {
      if (!items || items.length === 0) {
        if (galleryFilterTabs) galleryFilterTabs.style.display = 'none';
        galleryContainer.innerHTML = `
          <div style="grid-column: 1 / -1; background: var(--white); border: 2px dashed var(--neutral-300); border-radius: var(--radius-xl); padding: 4rem 2rem; text-align: center;">
            <div style="width: 72px; height: 72px; border-radius: var(--radius-full); background: var(--primary-50); color: var(--primary-700); font-size: 2.25rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto;">
              <i class="fas fa-camera-retro"></i>
            </div>
            <h3 style="font-size: 1.5rem; color: var(--primary-900); font-weight: 800; margin-bottom: 0.5rem;">Community Photo Album</h3>
            <p style="font-size: 1rem; color: var(--neutral-600); max-width: 520px; margin: 0 auto 1.5rem auto; line-height: 1.6;">
              Photos from our recent cultural festivals, soccer tournaments, and community gatherings will appear here once added.
            </p>
            <div style="display: inline-flex; align-items: center; gap: 0.5rem; background: var(--neutral-100); padding: 0.65rem 1.25rem; border-radius: var(--radius-full); font-size: 0.875rem; color: var(--neutral-700);">
              <i class="fas fa-info-circle" style="color: var(--accent-gold-600);"></i>
              <span>Ready for your own photos in <code>js/data.js</code></span>
            </div>
          </div>
        `;
        return;
      }

      if (galleryFilterTabs) galleryFilterTabs.style.display = 'flex';
      galleryContainer.innerHTML = items.map(item => `
        <div class="gallery-item" onclick="openLightbox('${item.image}', '${item.title}', '${item.caption}')">
          <img src="${item.image}" alt="${item.title}" loading="lazy" style="background: #f1f5f9;">
          <div class="gallery-overlay">
            <h4 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.25rem;">${item.title}</h4>
            <p style="font-size: 0.8125rem; color: rgba(255,255,255,0.85);">${item.caption}</p>
          </div>
        </div>
      `).join('');
    };

    renderGallery(SCGNC_DATA.gallery);

    // Gallery Category Filtering
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const cat = tab.dataset.category;
        if (cat === 'all') {
          renderGallery(SCGNC_DATA.gallery);
        } else {
          renderGallery(SCGNC_DATA.gallery.filter(g => g.category === cat));
        }
      });
    });
  }

  // 7. Render FAQ Accordion
  const faqContainer = document.getElementById('faq-list-container');
  if (faqContainer) {
    faqContainer.innerHTML = SCGNC_DATA.faqs.map((faq, i) => `
      <div class="faq-item ${i === 0 ? 'active' : ''}">
        <button class="faq-question" onclick="toggleFAQ(this)">
          <span>${faq.q}</span>
          <i class="fas fa-chevron-down faq-chevron"></i>
        </button>
        <div class="faq-answer">
          <p>${faq.a}</p>
        </div>
      </div>
    `).join('');
  }

  // 8. Initialize Registration Wizard & Donation
  new SCGRegistrationWizard();
  new SCGDonationManager();

  // 9. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value;
      showToast(`Asante sana, ${name}! Your message has been received. The Secretariat will respond shortly.`, 'success');
      contactForm.reset();
    });
  }

  // 10. Global Search Input Autocomplete
  const globalSearchInput = document.getElementById('global-search-input');
  const searchResultsBox = document.getElementById('search-results-box');

  if (globalSearchInput && searchResultsBox) {
    globalSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResultsBox.innerHTML = '<p style="color: var(--neutral-400); text-align: center; padding: 2rem;">Type keywords to search across all community documents, leaders, events, and resources...</p>';
        return;
      }

      const results = [];
      // Search documents
      SCGNC_DATA.documents.forEach(d => {
        if (d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)) {
          results.push({ type: 'Document', title: d.title, snippet: d.description, link: '#documents' });
        }
      });
      // Search leaders
      SCGNC_DATA.committee.forEach(l => {
        if (l.name.toLowerCase().includes(q) || l.role.toLowerCase().includes(q)) {
          results.push({ type: 'Leadership', title: `${l.name} (${l.role})`, snippet: `Email: ${l.email}`, link: '#leadership' });
        }
      });
      // Search events
      SCGNC_DATA.events.forEach(ev => {
        if (ev.title.toLowerCase().includes(q) || ev.description.toLowerCase().includes(q)) {
          results.push({ type: 'Event', title: ev.title, snippet: `${ev.month} ${ev.day} • ${ev.location}`, link: '#events' });
        }
      });

      if (results.length === 0) {
        searchResultsBox.innerHTML = `<p style="color: var(--neutral-500); text-align: center; padding: 2rem;">No matching results found for "<strong>${q}</strong>". Try searching for "Constitution", "Welfare", "Kuria", or "Soccer".</p>`;
      } else {
        searchResultsBox.innerHTML = results.map(r => `
          <a href="${r.link}" onclick="closeModal('search-modal')" style="display: block; padding: 1rem; border-bottom: 1px solid var(--neutral-200); text-decoration: none;">
            <span class="badge-tag badge-gold" style="margin-bottom: 0.35rem;">${r.type}</span>
            <h4 style="font-size: 1.05rem; color: var(--primary-900);">${r.title}</h4>
            <p style="font-size: 0.8125rem; color: var(--neutral-600); margin: 0;">${r.snippet}</p>
          </a>
        `).join('');
      }
    });
  }
});

// Helper Functions
function toggleFAQ(btn) {
  const item = btn.parentElement;
  item.classList.toggle('active');
}

function openLightbox(imgSrc, title, caption) {
  const modal = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');

  if (modal && imgEl) {
    imgEl.src = imgSrc;
    if (titleEl) titleEl.textContent = title;
    if (captionEl) captionEl.textContent = caption;
    openModal('lightbox-modal');
  }
}

function previewDocument(docId) {
  const doc = SCGNC_DATA.documents.find(d => d.id === docId);
  if (!doc) return;

  const modal = document.getElementById('doc-preview-modal');
  const titleEl = document.getElementById('doc-preview-title');
  const bodyEl = document.getElementById('doc-preview-body');

  if (modal && titleEl && bodyEl) {
    titleEl.textContent = doc.title;
    bodyEl.innerHTML = `
      <div style="background: var(--neutral-50); padding: 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--neutral-200); margin-bottom: 1.5rem;">
        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
          <div class="doc-icon" style="font-size: 1.5rem; width: 50px; height: 50px;"><i class="fas fa-file-alt"></i></div>
          <div>
            <h4 style="font-size: 1.15rem; color: var(--neutral-900);">${doc.title}</h4>
            <span style="font-size: 0.8125rem; color: var(--neutral-500);">Category: ${doc.category} • Format: ${doc.format} • Size: ${doc.size}</span>
          </div>
        </div>
        <p style="font-size: 0.9375rem; color: var(--neutral-700); line-height: 1.6;">${doc.description}</p>
      </div>

      <div style="border: 1px solid var(--neutral-300); border-radius: var(--radius-md); padding: 1.5rem; font-family: var(--font-mono); font-size: 0.8125rem; max-height: 280px; overflow-y: auto; background: var(--white);">
        <p><strong>=== SWAHILI COMMUNITY GROUP OF NORTH CAROLINA ===</strong></p>
        <p>Document: ${doc.title}</p>
        <p>Effective Date: ${doc.date}</p>
        <p>Jurisdiction: State of North Carolina, United States</p>
        <hr style="margin: 0.75rem 0; border: none; border-top: 1px dashed var(--neutral-300);">
        <p>ARTICLE I: NAME AND OBJECTIVES</p>
        <p>The name of the association is Swahili Community Group of North Carolina (SCGNC). The organization is established to foster unity, cultural heritage, welfare assistance, and social-economic empowerment for all East Africans living in North Carolina.</p>
        <p>ARTICLE II: MEMBERSHIP AND WELFARE BENEFITS</p>
        <p>Every registered member in good standing is entitled to emergency welfare coverage, voting rights at the Annual General Meeting, and participation in all community welfare interventions as specified in the bylaws.</p>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem;">
        <button class="btn btn-outline" onclick="closeModal('doc-preview-modal')">Close</button>
        <button class="btn btn-primary" onclick="downloadDocument('${doc.title}', '${doc.downloadUrl}')">
          <i class="fas fa-download"></i> Download Full Document
        </button>
      </div>
    `;
    openModal('doc-preview-modal');
  }
}

function downloadDocument(title, url) {
  showToast(`Downloading: ${title}...`, 'gold');
  const content = `SWAHILI COMMUNITY GROUP OF NORTH CAROLINA (SCGNC)\nOfficial Document: ${title}\nP.O. Box 1741, Cary, NC 27512\n\nThis document is official property of SCGNC.\nWebsite: https://www.swahilicommunitygroupnc.org/`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
  link.click();
}

function openRSVPModal(eventId) {
  const event = SCGNC_DATA.events.find(e => e.id === eventId);
  if (!event) return;

  const modal = document.getElementById('rsvp-modal');
  const titleEl = document.getElementById('rsvp-event-title');
  if (modal && titleEl) {
    titleEl.textContent = event.title;
    openModal('rsvp-modal');
  }
}

function addToCalendar(eventId) {
  const event = SCGNC_DATA.events.find(e => e.id === eventId);
  if (!event) return;

  const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Swahili Community Group NC//Events//EN
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${event.title.replace(/[^a-zA-Z0-9]/g, '_')}.ics`;
  link.click();
  showToast(`Calendar invite (.ics) generated for ${event.title}`, 'success');
}
