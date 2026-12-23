(() => {
  const WORKSPACE_DATA = {
    finance: [
      {
        id: 'MOD-FIN',
        title: 'Finance, General Ledger & Multi-Entity Accounting',
        source: 'Odoo Accounting · Custom Ledger Rules',
        owner: 'Finance Practice',
        eta: 'Phase 1 Core',
        status: 'Production Ready',
        done: true,
        notes: 'Automated journal entries from sales, purchases, and stock moves with multi-currency support, bank feeds, and instant P&L or balance sheet reporting.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      },
      {
        id: 'MOD-TAX',
        title: 'Tax Compliance, Invoicing & Audit Controls',
        source: 'Local Fiscal Rules · Approval Workflows',
        owner: 'Compliance Lead',
        eta: 'Phase 1 Core',
        status: 'Production Ready',
        done: true,
        notes: 'Role-based invoice approvals, localized tax templates, electronic invoicing exports, and immutable audit logs ready for statutory inspections.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      },
      {
        id: 'MOD-TRE',
        title: 'Treasury, Budgets & Automated Bank Reconciliation',
        source: 'Bank API Bridge · Cash Forecasting',
        owner: 'ERP Architect',
        eta: 'Week 3–4',
        status: 'Configurable',
        done: false,
        notes: 'Matches incoming customer payments and vendor disbursements automatically while tracking department budgets against real commitments.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      }
    ],
    supply: [
      {
        id: 'MOD-INV',
        title: 'Multi-Warehouse Inventory & Barcode Operations',
        source: 'Odoo Inventory · RF Scanners',
        owner: 'Supply Chain Lead',
        eta: 'Phase 1 Core',
        status: 'Production Ready',
        done: true,
        notes: 'Real-time lot/serial traceability, automated reorder rules, cross-warehouse transfers, and handheld barcode receiving and picking.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      },
      {
        id: 'MOD-MRP',
        title: 'Manufacturing, Bills of Materials & Work Centers',
        source: 'Odoo MRP · Custom Shop-Floor UI',
        owner: 'Manufacturing Practice',
        eta: 'Week 4–6',
        status: 'Configurable',
        done: false,
        notes: 'Multi-level BOMs, routing schedules, raw material reservations, scrap tracking, and real-time production cost per batch.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      },
      {
        id: 'MOD-PRO',
        title: 'Procurement, RFQs & Vendor Cost Control',
        source: 'Automated Purchase Orders · 3-Way Match',
        owner: 'Operations Lead',
        eta: 'Week 2–3',
        status: 'Configurable',
        done: false,
        notes: 'Compare vendor price lists, enforce purchase approval thresholds, and verify PO vs. receipt vs. vendor bill before payout.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      }
    ],
    people: [
      {
        id: 'MOD-HRP',
        title: 'HR, Payroll, Attendance & Expense Workflows',
        source: 'Odoo HR · Custom Payroll Engine',
        owner: 'People Systems',
        eta: 'Week 4–5',
        status: 'Configurable',
        done: false,
        notes: 'Employee contracts, biometric/badge attendance sync, leave approvals, expense reimbursements, and automated monthly payslip runs.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      },
      {
        id: 'MOD-CRM',
        title: 'CRM, B2B Quotations & Order Pipeline',
        source: 'Sales Automation · E-Commerce Sync',
        owner: 'Commercial Lead',
        eta: 'Phase 1 Core',
        status: 'Production Ready',
        done: true,
        notes: 'Unified lead pipeline, custom price-tier quotes, instant conversion from quote to sales order, and live margin visibility.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      },
      {
        id: 'MOD-POS',
        title: 'Omnichannel Point of Sale (POS) & Retail Sync',
        source: 'Offline-Resilient POS · Stock Bridge',
        owner: 'Retail & IT Team',
        eta: 'Week 3–4',
        status: 'Configurable',
        done: false,
        notes: 'Fast checkout terminals synced directly with central inventory and accounting, supporting thermal printers, loyalty rules, and multi-store cash closing.',
        actionLabel: 'Include in ERP Scope',
        doneLabel: 'Included in Scope'
      }
    ]
  };

  let currentView = 'finance';
  let selectedId = WORKSPACE_DATA.finance[0].id;

  const header = document.getElementById('site-header');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const workspaceList = document.getElementById('workspace-list');
  const workspaceInspector = document.getElementById('workspace-inspector');
  const workspaceSummary = document.getElementById('workspace-summary');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hasAttribute('hidden');
      if (isOpen) {
        mobileDrawer.setAttribute('hidden', '');
        mobileBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.removeAttribute('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
      }
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function renderWorkspace() {
    const items = WORKSPACE_DATA[currentView];
    if (!items.some((item) => item.id === selectedId)) {
      selectedId = items[0].id;
    }

    const doneCount = items.filter((item) => item.done).length;
    workspaceSummary.innerHTML = `<span class="mono">${items.length} modules &middot; ${doneCount} scoped</span>`;

    workspaceList.innerHTML = '';
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `signal-row${item.id === selectedId ? ' selected' : ''}`;
      btn.innerHTML = `
        <div class="signal-row-top">
          <span class="signal-id">${item.id}</span>
          <span class="signal-state ${item.done ? 'done' : 'active-flag'}">${item.done ? 'In Scope' : item.status}</span>
        </div>
        <div class="signal-title">${item.title}</div>
        <div class="signal-meta">${item.source} &middot; ${item.owner}</div>
      `;
      btn.addEventListener('click', () => {
        selectedId = item.id;
        renderWorkspace();
      });
      workspaceList.appendChild(btn);
    });

    const active = items.find((item) => item.id === selectedId) || items[0];
    workspaceInspector.innerHTML = `
      <div class="inspector-header">
        <span class="signal-id">${active.id} &middot; ${active.source}</span>
        <h3>${active.title}</h3>
        <p class="inspector-notes">${active.notes}</p>
      </div>
      <div>
        <dl class="inspector-facts">
          <div>
            <dt>Practice Lead</dt>
            <dd>${active.owner}</dd>
          </div>
          <div>
            <dt>Delivery Window</dt>
            <dd>${active.eta}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>${active.done ? 'Included in Scope' : active.status}</dd>
          </div>
          <div>
            <dt>Stack Options</dt>
            <dd>Odoo / Custom ERP</dd>
          </div>
        </dl>
        <div style="margin-top: 16px;">
          <button type="button" class="btn ${active.done ? 'btn-secondary' : 'btn-primary'} btn-full" id="toggle-item-state">
            ${active.done ? active.doneLabel : active.actionLabel}
          </button>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById('toggle-item-state');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        active.done = !active.done;
        renderWorkspace();
      });
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentView = btn.dataset.view;
      tabButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });
      const panel = document.getElementById('panel-workspace');
      if (panel) panel.setAttribute('aria-labelledby', btn.id);
      renderWorkspace();
    });
  });

  renderWorkspace();

  // Consolidation & ROI Estimator
  const teamRange = document.getElementById('team-size-range');
  const hoursRange = document.getElementById('triage-hours-range');
  const teamOutput = document.getElementById('team-size-output');
  const hoursOutput = document.getElementById('triage-hours-output');
  const calcWeekly = document.getElementById('calc-weekly-hours');
  const calcQuarter = document.getElementById('calc-quarter-days');
  const calcAnnual = document.getElementById('calc-annual-value');

  function updateCalculator() {
    const users = Number(teamRange.value);
    const hrs = Number(hoursRange.value);
    const savedWeekly = Math.round(users * hrs * 0.65);
    const quarterDays = Math.round((savedWeekly * 13) / 8);
    const annualValue = Math.round(savedWeekly * 52 * 45);

    teamOutput.textContent = `${users} users`;
    hoursOutput.textContent = `${hrs.toFixed(1)} hrs`;
    calcWeekly.textContent = `${savedWeekly.toLocaleString()} hrs / wk`;
    calcQuarter.textContent = `Equivalent to ${quarterDays.toLocaleString()} full staff working days per quarter`;
    calcAnnual.textContent = `$${annualValue.toLocaleString()}`;
  }

  if (teamRange && hoursRange) {
    teamRange.addEventListener('input', updateCalculator);
    hoursRange.addEventListener('input', updateCalculator);
    updateCalculator();
  }

  // Engagement Mode Toggle
  const billingBtns = document.querySelectorAll('.billing-btn');
  const priceAmounts = document.querySelectorAll('.price-amount[data-project]');
  const pricePeriods = document.querySelectorAll('.price-period[data-project-period]');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      billingBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      priceAmounts.forEach((el) => {
        el.textContent = mode === 'project' ? el.dataset.project : el.dataset.retainer;
      });
      pricePeriods.forEach((el) => {
        el.textContent = mode === 'project' ? el.dataset.projectPeriod : el.dataset.retainerPeriod;
      });
    });
  });

  // FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        if (expanded) {
          panel.setAttribute('hidden', '');
        } else {
          panel.removeAttribute('hidden');
        }
      }
    });
  });

  // Consultation Request Forms & Modals
  const accessModal = document.getElementById('access-modal');
  const closeAccessBtn = document.getElementById('close-access-modal');
  const modalPlanSelect = document.getElementById('modal-plan');
  const modalPlanLabel = document.getElementById('modal-plan-label');
  const modalForm = document.getElementById('modal-waitlist-form');
  const modalFeedback = document.getElementById('modal-feedback');
  const inlineForm = document.getElementById('inline-waitlist-form');
  const inlineEmail = document.getElementById('waitlist-email');
  const inlineFeedback = document.getElementById('inline-feedback');

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
  }

  function makeReferenceCode(email) {
    let hash = 0;
    for (let i = 0; i < email.length; i += 1) {
      hash = (hash * 31 + email.charCodeAt(i)) % 9000;
    }
    return `AYMO-ERP-${1000 + hash}`;
  }

  function openAccessModal(plan = 'Full ERP Rollout') {
    if (modalPlanSelect) modalPlanSelect.value = plan;
    if (modalPlanLabel) modalPlanLabel.textContent = plan;
    modalFeedback.textContent = '';
    modalFeedback.className = 'form-feedback';
    accessModal.removeAttribute('hidden');
    document.getElementById('modal-name')?.focus();
  }

  function closeAllModals() {
    accessModal?.setAttribute('hidden', '');
    infoModal?.setAttribute('hidden', '');
    cmdModal?.setAttribute('hidden', '');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openAccessModal(btn.dataset.openModal || 'Full ERP Rollout');
    });
  });

  if (modalPlanSelect) {
    modalPlanSelect.addEventListener('change', () => {
      if (modalPlanLabel) modalPlanLabel.textContent = modalPlanSelect.value;
    });
  }

  closeAccessBtn?.addEventListener('click', closeAllModals);

  const savedInquiry = localStorage.getItem('aymo_erp_inquiry');
  if (savedInquiry && inlineFeedback) {
    try {
      const parsed = JSON.parse(savedInquiry);
      if (parsed && parsed.code && parsed.email) {
        inlineFeedback.className = 'form-feedback success';
        inlineFeedback.textContent = `Consultation saved for ${parsed.email} · Reference ${parsed.code}`;
      }
    } catch {
      localStorage.removeItem('aymo_erp_inquiry');
    }
  }

  if (inlineForm) {
    inlineForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = inlineEmail.value.trim();
      if (!isValidEmail(email)) {
        inlineFeedback.className = 'form-feedback error';
        inlineFeedback.textContent = 'Please enter a valid work email address.';
        inlineEmail.focus();
        return;
      }
      const code = makeReferenceCode(email);
      localStorage.setItem('aymo_erp_inquiry', JSON.stringify({ email, code, plan: 'ERP Consultation' }));
      inlineFeedback.className = 'form-feedback success';
      inlineFeedback.textContent = `Request logged! Reference ${code} (${email}).`;
      inlineForm.reset();
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('modal-name').value.trim();
      const email = document.getElementById('modal-email').value.trim();
      const team = document.getElementById('modal-team').value.trim();
      const focus = document.getElementById('modal-focus')?.value.trim() || '';
      const plan = modalPlanSelect.value;

      if (!name || !team || !isValidEmail(email)) {
        modalFeedback.className = 'form-feedback error';
        modalFeedback.textContent = 'Please enter your name, company name, and a valid work email.';
        return;
      }

      const code = makeReferenceCode(email);
      localStorage.setItem('aymo_erp_inquiry', JSON.stringify({ name, email, team, plan, focus, code }));
      modalFeedback.className = 'form-feedback success';
      modalFeedback.textContent = `Confirmed for ${team} (${plan}). Reference: ${code}.`;
      if (inlineFeedback) {
        inlineFeedback.className = 'form-feedback success';
        inlineFeedback.textContent = `Consultation saved for ${team} · Reference ${code}`;
      }
    });
  }

  // Info Modal (Security / Privacy / Terms)
  const infoModal = document.getElementById('info-modal');
  const infoTitle = document.getElementById('info-modal-title');
  const infoBody = document.getElementById('info-modal-body');
  const closeInfoBtn = document.getElementById('close-info-modal');

  const INFO_COPY = {
    security: {
      title: 'Security & Hosting',
      paragraphs: [
        'Aymo deploys Odoo and custom ERP stacks on isolated cloud environments or your own on-premise servers with TLS encryption, firewall hardening, and automated off-site backups.',
        'Role-based access control and audit logs ensure financial, HR, and inventory records remain protected and traceable.'
      ]
    },
    privacy: {
      title: 'Data Confidentiality',
      paragraphs: [
        'Your company ledgers, customer lists, supplier pricing, and custom ERP source code remain strictly your property under mutual NDA.',
        'All staging databases used during migration are sanitized and isolated from public networks.'
      ]
    },
    terms: {
      title: 'SLA & Engagement Terms',
      paragraphs: [
        'Discovery audits deliver fixed-scope architecture blueprints and milestone estimates before implementation starts.',
        'Managed ERP & IT retainers include guaranteed response SLAs, proactive server monitoring, and scheduled upgrade windows.'
      ]
    }
  };

  document.querySelectorAll('[data-info-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.infoModal;
      const content = INFO_COPY[key];
      if (!content) return;
      infoTitle.textContent = content.title;
      infoBody.innerHTML = content.paragraphs.map((p) => `<p>${p}</p>`).join('');
      infoModal.removeAttribute('hidden');
    });
  });

  closeInfoBtn?.addEventListener('click', closeAllModals);

  // Command Palette
  const cmdModal = document.getElementById('cmd-modal');
  const cmdTrigger = document.getElementById('open-cmd-btn');
  const cmdSearch = document.getElementById('cmd-search');
  const cmdResults = document.getElementById('cmd-results');

  const COMMANDS = [
    { label: 'Explore Finance & Tax Compliance Module', tag: 'Module', run: () => { document.getElementById('tab-finance')?.click(); window.location.hash = '#workflow'; } },
    { label: 'Explore Inventory & Manufacturing (MRP)', tag: 'Module', run: () => { document.getElementById('tab-supply')?.click(); window.location.hash = '#workflow'; } },
    { label: 'Explore HR, Payroll, CRM & POS', tag: 'Module', run: () => { document.getElementById('tab-people')?.click(); window.location.hash = '#workflow'; } },
    { label: 'View Odoo, Custom ERP & IT Services', tag: 'Section', run: () => { window.location.hash = '#workspace'; } },
    { label: 'Open ERP Consolidation ROI Estimator', tag: 'Section', run: () => { window.location.hash = '#calculator'; } },
    { label: 'Compare Implementation & Retainer Models', tag: 'Section', run: () => { window.location.hash = '#pricing'; } },
    { label: 'Book an ERP Consultation / Audit', tag: 'Modal', run: () => { openAccessModal('Full ERP Rollout'); } }
  ];

  function renderCommands(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = COMMANDS.filter((cmd) => cmd.label.toLowerCase().includes(q));
    cmdResults.innerHTML = '';
    filtered.forEach((cmd) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `<span>${cmd.label}</span><span class="cmd-tag">${cmd.tag}</span>`;
      button.addEventListener('click', () => {
        closeAllModals();
        cmd.run();
      });
      li.appendChild(button);
      cmdResults.appendChild(li);
    });
  }

  function openCmdPalette() {
    renderCommands('');
    cmdModal.removeAttribute('hidden');
    if (cmdSearch) {
      cmdSearch.value = '';
      cmdSearch.focus();
    }
  }

  cmdTrigger?.addEventListener('click', openCmdPalette);
  cmdSearch?.addEventListener('input', () => renderCommands(cmdSearch.value));

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (cmdModal.hasAttribute('hidden')) {
        openCmdPalette();
      } else {
        closeAllModals();
      }
    } else if (event.key === 'Escape') {
      closeAllModals();
    }
  });

  [accessModal, infoModal, cmdModal].forEach((backdrop) => {
    backdrop?.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeAllModals();
      }
    });
  });
})();
