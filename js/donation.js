/* ==========================================================================
   SWAHILI COMMUNITY GROUP OF NORTH CAROLINA (SCGNC)
   Donation & Welfare Solidarity Fund Controller
   ========================================================================== */

class SCGDonationManager {
  constructor() {
    this.selectedAmount = 100;
    this.selectedFund = 'bereavement';
    this.init();
  }

  init() {
    this.bindEvents();
    this.updateImpactText();
  }

  bindEvents() {
    // Preset amount buttons
    const amountBtns = document.querySelectorAll('.amount-btn');
    const customInput = document.getElementById('custom-amount-input');

    amountBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        amountBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedAmount = parseInt(btn.dataset.amount, 10);
        if (customInput) customInput.value = '';
        this.updateImpactText();
      });
    });

    if (customInput) {
      customInput.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val) && val > 0) {
          amountBtns.forEach(b => b.classList.remove('active'));
          this.selectedAmount = val;
          this.updateImpactText();
        }
      });
    }

    // Fund allocation selector
    const fundSelect = document.getElementById('donation-fund-select');
    if (fundSelect) {
      fundSelect.addEventListener('change', (e) => {
        this.selectedFund = e.target.value;
        this.updateImpactText();
      });
    }

    // Copy payment links buttons
    const copyZelleBtn = document.getElementById('copy-zelle-btn');
    const copyCashappBtn = document.getElementById('copy-cashapp-btn');

    if (copyZelleBtn) {
      copyZelleBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(SCGNC_DATA.organization.zelle);
        showToast('Zelle Email copied to clipboard: ' + SCGNC_DATA.organization.zelle, 'success');
      });
    }

    if (copyCashappBtn) {
      copyCashappBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(SCGNC_DATA.organization.cashapp);
        showToast('CashApp Tag copied: ' + SCGNC_DATA.organization.cashapp, 'success');
      });
    }
  }

  updateImpactText() {
    const impactDisplay = document.getElementById('donation-impact-text');
    if (!impactDisplay) return;

    let text = "";
    if (this.selectedAmount <= 35) {
      text = `Your generous gift of <strong>$${this.selectedAmount}</strong> covers Swahili learning materials and storybooks for young children in North Carolina.`;
    } else if (this.selectedAmount <= 75) {
      text = `Your gift of <strong>$${this.selectedAmount}</strong> sponsors sports uniforms, soccer balls, and healthy refreshments for youth tournament participants.`;
    } else if (this.selectedAmount <= 150) {
      text = `Your support of <strong>$${this.selectedAmount}</strong> provides direct emergency relief groceries and compassionate solidarity for a family in crisis.`;
    } else if (this.selectedAmount <= 350) {
      text = `Your contribution of <strong>$${this.selectedAmount}</strong> directly empowers our Emergency Bereavement Solidarity Fund to support bereaved families with dignified care.`;
    } else {
      text = `Your patron donation of <strong>$${this.selectedAmount}</strong> serves as a foundational pillar for our East African Cultural Center and annual festival programs.`;
    }

    impactDisplay.innerHTML = text;
  }
}
