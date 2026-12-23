(() => {
  const WORKSPACE_DATA = {
    triage: [
      {
        id: 'SIG-418',
        title: 'Checkout webhook retry spikes on EU-West edge nodes',
        source: 'GitHub PR #812 · Sentry Alert',
        owner: 'Nadia K.',
        eta: 'Today, 16:00',
        status: 'Needs review',
        done: false,
        notes: 'Aymo correlated 14 customer reports in Slack #support directly to PR #812 idempotency key changes and queued a rollback-safe patch.',
        actionLabel: 'Mark Signal Resolved',
        doneLabel: 'Reopen Signal'
      },
      {
        id: 'SIG-419',
        title: 'Mobile Safari sticky toolbar jump during form focus',
        source: 'Linear MOB-94 · Design QA',
        owner: 'Tariq M.',
        eta: 'Tomorrow',
        status: 'Queued',
        done: false,
        notes: 'Visual diff verified on iOS 19 viewport. CSS viewport unit patch awaits final sign-off from design engineering.',
        actionLabel: 'Mark Signal Resolved',
        doneLabel: 'Reopen Signal'
      },
      {
        id: 'SIG-415',
        title: 'Consolidate SSO session refresh into background worker',
        source: 'GitHub PR #804 · Security',
        owner: 'Lina R.',
        eta: 'Shipped',
        status: 'Resolved',
        done: true,
        notes: 'Verified across 3 staging tenants with zero dropped token renewals. Linked to Release v2.4.1.',
        actionLabel: 'Mark Signal Resolved',
        doneLabel: 'Reopen Signal'
      }
    ],
    pulse: [
      {
        id: 'REL-241',
        title: 'v2.4.2 Core Workspace & Keyboard Navigation',
        source: '12 PRs merged · All checks green',
        owner: 'Release Train A',
        eta: 'Ready to ship',
        status: 'Verified',
        done: true,
        notes: 'Migration checks, smoke tests, and changelog notes are signed off. Zero blocking regressions detected.',
        actionLabel: 'Approve Release Gate',
        doneLabel: 'Hold Release'
      },
      {
        id: 'REL-242',
        title: 'v2.4.3 Billing Webhook Hardening',
        source: '4 PRs · 1 pending approval',
        owner: 'Platform Squad',
        eta: 'Thu 10:00 UTC',
        status: 'Awaiting sign-off',
        done: false,
        notes: 'Staging load test passed at 4,200 req/s. Waiting on final security reviewer approval before production promotion.',
        actionLabel: 'Approve Release Gate',
        doneLabel: 'Hold Release'
      },
      {
        id: 'REL-243',
        title: 'v2.5.0 Decision Graph Export API',
        source: '7 PRs · Beta customers opted in',
        owner: 'Core API',
        eta: 'Next Tuesday',
        status: 'In soak test',
        done: false,
        notes: 'Markdown and JSON schema exporters running cleanly in shadow mode across 18 design-partner workspaces.',
        actionLabel: 'Approve Release Gate',
        doneLabel: 'Hold Release'
      }
    ],
    decisions: [
      {
        id: 'ADR-089',
        title: 'Use append-only event log for cross-tool status sync',
        source: 'Signed off by Architecture Council',
        owner: 'Sami H.',
        eta: 'Accepted',
        status: 'Recorded',
        done: true,
        notes: 'Eliminates race conditions between GitHub webhook bursts and manual Linear state updates. Full replayability guaranteed.',
        actionLabel: 'Confirm Decision',
        doneLabel: 'Flag for Review'
      },
      {
        id: 'ADR-091',
        title: 'Default workspace digests to once-daily morning summary',
        source: 'Product · Customer Advisory',
        owner: 'Maya D.',
        eta: 'Under review',
        status: 'Proposed',
        done: false,
        notes: 'Reduces Slack interruption volume by 71% in pilot cohorts while keeping urgent P0 alerts immediate.',
        actionLabel: 'Confirm Decision',
        doneLabel: 'Flag for Review'
      },
      {
        id: 'ADR-092',
        title: 'Zero-retention policy for raw repository source blobs',
        source: 'Trust & Compliance',
        owner: 'Security Team',
        eta: 'Accepted',
        status: 'Recorded',
        done: true,
        notes: 'Aymo indexes only commit metadata, PR summaries, and issue links—never storing customer source files on disk.',
        actionLabel: 'Confirm Decision',
        doneLabel: 'Flag for Review'
      }
    ]
  };

  let currentView = 'triage';
  let selectedId = WORKSPACE_DATA.triage[0].id;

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
    workspaceSummary.innerHTML = `<span class="mono">${items.length} items &middot; ${doneCount} completed</span>`;

    workspaceList.innerHTML = '';
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `signal-row${item.id === selectedId ? ' selected' : ''}`;
      btn.innerHTML = `
        <div class="signal-row-top">
          <span class="signal-id">${item.id}</span>
          <span class="signal-state ${item.done ? 'done' : 'active-flag'}">${item.done ? 'Completed' : item.status}</span>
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
            <dt>Owner</dt>
            <dd>${active.owner}</dd>
          </div>
          <div>
            <dt>Target window</dt>
            <dd>${active.eta}</dd>
          </div>
          <div>
            <dt>State</dt>
            <dd>${active.done ? 'Completed' : active.status}</dd>
          </div>
          <div>
            <dt>Audit trail</dt>
            <dd>Verified</dd>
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

  // Impact Calculator
  const teamRange = document.getElementById('team-size-range');
  const hoursRange = document.getElementById('triage-hours-range');
  const teamOutput = document.getElementById('team-size-output');
  const hoursOutput = document.getElementById('triage-hours-output');
  const calcWeekly = document.getElementById('calc-weekly-hours');
  const calcQuarter = document.getElementById('calc-quarter-days');
  const calcAnnual = document.getElementById('calc-annual-value');

  function updateCalculator() {
    const seats = Number(teamRange.value);
    const hrs = Number(hoursRange.value);
    const savedWeekly = Math.round(seats * hrs * 0.6);
    const quarterDays = Math.round((savedWeekly * 13) / 8);
    const annualValue = Math.round(savedWeekly * 52 * 85);

    teamOutput.textContent = `${seats} seats`;
    hoursOutput.textContent = `${hrs.toFixed(1)} hrs`;
    calcWeekly.textContent = `${savedWeekly.toLocaleString()} hrs / wk`;
    calcQuarter.textContent = `Equivalent to ${quarterDays.toLocaleString()} full engineering days per quarter`;
    calcAnnual.textContent = `$${annualValue.toLocaleString()}`;
  }

  if (teamRange && hoursRange) {
    teamRange.addEventListener('input', updateCalculator);
    hoursRange.addEventListener('input', updateCalculator);
    updateCalculator();
  }

  // Billing Toggle
  const billingBtns = document.querySelectorAll('.billing-btn');
  const proPriceAmount = document.getElementById('pro-price-amount');
  const proPricePeriod = document.getElementById('pro-price-period');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      billingBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (proPriceAmount && proPricePeriod) {
        proPriceAmount.textContent = mode === 'annual' ? proPriceAmount.dataset.annual : proPriceAmount.dataset.monthly;
        proPricePeriod.textContent = mode === 'annual'
          ? 'per seat / month, billed annually'
          : 'per seat / month, billed monthly';
      }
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

  // Waitlist & Access Modals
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

  function makeReservationCode(email) {
    let hash = 0;
    for (let i = 0; i < email.length; i += 1) {
      hash = (hash * 31 + email.charCodeAt(i)) % 9000;
    }
    return `AYMO-${1000 + hash}`;
  }

  function openAccessModal(plan = 'Pro') {
    if (modalPlanSelect) modalPlanSelect.value = plan;
    if (modalPlanLabel) modalPlanLabel.textContent = `${plan} Plan`;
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
      openAccessModal(btn.dataset.openModal || 'Pro');
    });
  });

  if (modalPlanSelect) {
    modalPlanSelect.addEventListener('change', () => {
      if (modalPlanLabel) modalPlanLabel.textContent = `${modalPlanSelect.value} Plan`;
    });
  }

  closeAccessBtn?.addEventListener('click', closeAllModals);

  const savedReservation = localStorage.getItem('aymo_reservation');
  if (savedReservation && inlineFeedback) {
    try {
      const parsed = JSON.parse(savedReservation);
      if (parsed && parsed.code && parsed.email) {
        inlineFeedback.className = 'form-feedback success';
        inlineFeedback.textContent = `Workspace reserved for ${parsed.email} · Reservation code ${parsed.code}`;
      }
    } catch {
      localStorage.removeItem('aymo_reservation');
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
      const code = makeReservationCode(email);
      localStorage.setItem('aymo_reservation', JSON.stringify({ email, code, plan: 'Early Access' }));
      inlineFeedback.className = 'form-feedback success';
      inlineFeedback.textContent = `Reserved! Your Aymo workspace code is ${code} (${email}).`;
      inlineForm.reset();
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('modal-name').value.trim();
      const email = document.getElementById('modal-email').value.trim();
      const team = document.getElementById('modal-team').value.trim();
      const plan = modalPlanSelect.value;

      if (!name || !team || !isValidEmail(email)) {
        modalFeedback.className = 'form-feedback error';
        modalFeedback.textContent = 'Please enter your name, workspace slug, and a valid email.';
        return;
      }

      const code = makeReservationCode(email);
      localStorage.setItem('aymo_reservation', JSON.stringify({ name, email, team, plan, code }));
      modalFeedback.className = 'form-feedback success';
      modalFeedback.textContent = `Confirmed for "${team}" (${plan}). Reservation code: ${code}.`;
      if (inlineFeedback) {
        inlineFeedback.className = 'form-feedback success';
        inlineFeedback.textContent = `Workspace "${team}" reserved · Code ${code}`;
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
      title: 'Security Overview',
      paragraphs: [
        'Aymo uses read-scoped GitHub App permissions and indexes pull request metadata, status checks, and decision links without retaining source repository blobs on disk.',
        'All traffic is encrypted with TLS 1.3 in transit and AES-256 at rest, with SAML SSO and SCIM available on Scale workspaces.'
      ]
    },
    privacy: {
      title: 'Privacy Commitment',
      paragraphs: [
        'We never sell workspace telemetry or train public models on your team discussions, release notes, or engineering decisions.',
        'Workspace owners can export or permanently delete all organization records in Markdown or JSON format at any time.'
      ]
    },
    terms: {
      title: 'Terms of Service',
      paragraphs: [
        'Starter workspaces are free up to 5 seats with no credit card required. Paid Pro workspaces include a 14-day evaluation period and prorated seat adjustments.',
        'Service uptime targets and enterprise data residency terms are governed by your workspace agreement.'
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
    { label: 'Jump to Interactive Workflow', tag: 'Section', run: () => { window.location.hash = '#workflow'; } },
    { label: 'Switch to Signal Triage View', tag: 'Action', run: () => { document.getElementById('tab-triage')?.click(); window.location.hash = '#workflow'; } },
    { label: 'Switch to Release Pulse View', tag: 'Action', run: () => { document.getElementById('tab-pulse')?.click(); window.location.hash = '#workflow'; } },
    { label: 'Switch to Decision Log View', tag: 'Action', run: () => { document.getElementById('tab-decisions')?.click(); window.location.hash = '#workflow'; } },
    { label: 'Open Focus Impact Calculator', tag: 'Section', run: () => { window.location.hash = '#calculator'; } },
    { label: 'View Pricing Plans', tag: 'Section', run: () => { window.location.hash = '#pricing'; } },
    { label: 'Request Early Access', tag: 'Modal', run: () => { openAccessModal('Pro'); } }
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
