/* ==========================================================================
   SWAHILI COMMUNITY GROUP OF NORTH CAROLINA (SCGNC)
   Membership Registration & Digital Card Generator
   ========================================================================== */

class SCGRegistrationWizard {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 4;
    this.formData = {
      tier: 'family',
      tierPrice: 100,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: 'Cary',
      zip: '27512',
      originCountry: 'Kenya',
      maritalStatus: 'Family',
      dependents: '',
      volunteerInterests: [],
      memberId: ''
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateStepDisplay();
  }

  bindEvents() {
    // Next / Prev buttons
    const nextBtn = document.getElementById('reg-next-btn');
    const prevBtn = document.getElementById('reg-prev-btn');
    const submitBtn = document.getElementById('reg-submit-btn');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.nextStep());
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.prevStep());
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.submitRegistration();
      });
    }

    // Tier selection buttons
    const tierCards = document.querySelectorAll('.tier-select-card');
    tierCards.forEach(card => {
      card.addEventListener('click', () => {
        tierCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.formData.tier = card.dataset.tier;
        this.formData.tierPrice = parseInt(card.dataset.price, 10);
      });
    });
  }

  validateStep(step) {
    if (step === 1) {
      const fName = document.getElementById('reg-first-name')?.value.trim();
      const lName = document.getElementById('reg-last-name')?.value.trim();
      const email = document.getElementById('reg-email')?.value.trim();
      const phone = document.getElementById('reg-phone')?.value.trim();

      if (!fName || !lName || !email || !phone) {
        showToast('Please fill in all required personal contact fields.', 'error');
        return false;
      }

      this.formData.firstName = fName;
      this.formData.lastName = lName;
      this.formData.email = email;
      this.formData.phone = phone;
      this.formData.address = document.getElementById('reg-address')?.value.trim() || '';
      this.formData.city = document.getElementById('reg-city')?.value.trim() || 'Cary';
      this.formData.zip = document.getElementById('reg-zip')?.value.trim() || '27512';
      return true;
    }

    if (step === 2) {
      this.formData.originCountry = document.getElementById('reg-country')?.value || 'Kenya';
      this.formData.dependents = document.getElementById('reg-dependents')?.value.trim() || 'None';
      return true;
    }

    if (step === 3) {
      // Collect selected volunteer checkboxes
      const checkedBoxes = document.querySelectorAll('input[name="volunteer-interest"]:checked');
      this.formData.volunteerInterests = Array.from(checkedBoxes).map(cb => cb.value);
      this.populateReview();
      return true;
    }

    return true;
  }

  nextStep() {
    if (this.validateStep(this.currentStep)) {
      if (this.currentStep < this.totalSteps) {
        this.currentStep++;
        this.updateStepDisplay();
      }
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStepDisplay();
    }
  }

  updateStepDisplay() {
    // Hide all step sections
    document.querySelectorAll('.reg-step-content').forEach(el => el.style.display = 'none');
    
    // Show current step section
    const currentSection = document.getElementById(`reg-step-${this.currentStep}`);
    if (currentSection) {
      currentSection.style.display = 'block';
    }

    // Update tab indicators
    document.querySelectorAll('.step-tab').forEach((tab, index) => {
      const stepNum = index + 1;
      tab.classList.remove('active', 'completed');
      if (stepNum === this.currentStep) {
        tab.classList.add('active');
      } else if (stepNum < this.currentStep) {
        tab.classList.add('completed');
      }
    });

    // Update buttons visibility
    const prevBtn = document.getElementById('reg-prev-btn');
    const nextBtn = document.getElementById('reg-next-btn');
    const submitBtn = document.getElementById('reg-submit-btn');

    if (prevBtn) {
      prevBtn.style.display = this.currentStep === 1 ? 'none' : 'inline-flex';
    }

    if (nextBtn) {
      nextBtn.style.display = this.currentStep === this.totalSteps ? 'none' : 'inline-flex';
    }

    if (submitBtn) {
      submitBtn.style.display = this.currentStep === this.totalSteps ? 'inline-flex' : 'none';
    }
  }

  populateReview() {
    const reviewContainer = document.getElementById('reg-review-summary');
    if (!reviewContainer) return;

    this.formData.memberId = `SCGNC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    reviewContainer.innerHTML = `
      <div class="review-box" style="background: var(--neutral-50); padding: 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--neutral-200);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--neutral-200); padding-bottom: 0.75rem;">
          <div>
            <h4 style="font-size: 1.25rem; font-weight: 800; color: var(--primary-900);">${this.formData.firstName} ${this.formData.lastName}</h4>
            <span style="font-size: 0.8125rem; color: var(--neutral-500);">Origin: ${this.formData.originCountry} • Residing: ${this.formData.city}, NC</span>
          </div>
          <span class="badge-tag badge-gold">${this.formData.tier.toUpperCase()} MEMBERSHIP</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; font-size: 0.875rem; margin-bottom: 1.25rem;">
          <div><strong>Email:</strong> ${this.formData.email}</div>
          <div><strong>Phone:</strong> ${this.formData.phone}</div>
          <div><strong>Address:</strong> ${this.formData.address || 'P.O. Box / NC Residence'}</div>
          <div><strong>Annual Dues:</strong> $${this.formData.tierPrice}/yr</div>
        </div>

        <div style="background: var(--primary-100); border-left: 4px solid var(--primary-700); padding: 0.85rem 1rem; border-radius: var(--radius-sm); font-size: 0.8125rem; color: var(--primary-900);">
          <strong>Payment Verification:</strong> Membership activation completes upon submitting annual dues ($${this.formData.tierPrice}) via Zelle to <code>${SCGNC_DATA.organization.zelle}</code> or Check to <code>${SCGNC_DATA.organization.address.full}</code>.
        </div>
      </div>
    `;
  }

  submitRegistration() {
    showToast('Karibu! Registration submitted successfully!', 'success');
    
    // Hide form, show digital membership card
    const formWrapper = document.getElementById('reg-form-wrapper');
    const successCard = document.getElementById('reg-success-card');
    
    if (formWrapper) formWrapper.style.display = 'none';
    if (successCard) {
      successCard.style.display = 'block';
      this.generateDigitalCard();
    }
  }

  generateDigitalCard() {
    const canvas = document.getElementById('membership-card-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 700;
    canvas.height = 420;

    // Background gradient (Emerald to deep forest)
    const gradient = ctx.createLinearGradient(0, 0, 700, 420);
    gradient.addColorStop(0, '#062e22');
    gradient.addColorStop(1, '#0f5c45');
    ctx.fillStyle = gradient;
    ctx.roundRect(0, 0, 700, 420, 24);
    ctx.fill();

    // Gold Top Ribbon
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, 700, 8);

    // Kente geometric accents
    ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
    ctx.beginPath();
    ctx.arc(650, 50, 120, 0, Math.PI * 2);
    ctx.fill();

    // Organization Header
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 22px Outfit, sans-serif';
    ctx.fillText('SWAHILI COMMUNITY GROUP NC', 40, 55);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '500 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText('OFFICIAL DIASPORA MEMBERSHIP CARD • CARY, NC', 40, 80);

    // Member Name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px Outfit, sans-serif';
    ctx.fillText(`${this.formData.firstName} ${this.formData.lastName}`, 40, 160);

    // Member Details Row
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText('MEMBERSHIP ID', 40, 220);
    ctx.fillText('TIER', 240, 220);
    ctx.fillText('VALID THROUGH', 420, 220);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 18px JetBrains Mono, monospace';
    ctx.fillText(this.formData.memberId, 40, 250);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px Outfit, sans-serif';
    ctx.fillText(this.formData.tier.toUpperCase(), 240, 250);
    ctx.fillText(`DEC ${new Date().getFullYear() + 1}`, 420, 250);

    // Motto Bar
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.roundRect(40, 310, 620, 60, 12);
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'italic 600 14px Plus Jakarta Sans, sans-serif';
    ctx.fillText('“Umoja ni Nguvu • Unity is Strength”', 60, 345);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '500 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText('swahilicommunitygroupnc.org', 460, 345);

    // Download Button Setup
    const downloadBtn = document.getElementById('download-card-btn');
    if (downloadBtn) {
      downloadBtn.onclick = () => {
        const link = document.createElement('a');
        link.download = `${this.formData.firstName}_SCGNC_Membership_Card.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      };
    }
  }
}
