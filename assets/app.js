/* ==========================================================================
   KESTREL FIVE — Interactive Telemetry, Roster Scouting & Tryout Evaluator
   Zero external dependencies. Offline file:// compatible.
   All team names, players, fixtures, and statistics are fictional demo data.
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_THEME = 'k5_theme';
  var VALID_THEMES = ['broadcast', 'daylight', 'crimson'];

  var ROSTER = [
    {
      id: 'vexor',
      tag: 'VEXOR',
      real: 'Kael Lind',
      division: 'fps',
      divisionLabel: 'Tactical FPS',
      role: 'Entry / Duelist',
      kda: '1.34',
      winRate: '68%',
      acs: '246',
      impact: 91,
      clutch: 84,
      comms: 88,
      agents: ['Vanguard', 'Raze-Class', 'Flash Initiator'],
      notes: 'Primary space-creator on attack halves. Leads Kestrel Five in opening duel conversion across fictional regional split maps.'
    },
    {
      id: 'nyx',
      tag: 'NYX',
      real: 'Sora Takahashi',
      division: 'fps',
      divisionLabel: 'Tactical FPS',
      role: 'IGL / Controller',
      kda: '1.18',
      winRate: '71%',
      acs: '204',
      impact: 82,
      clutch: 93,
      comms: 97,
      agents: ['Smoke Anchor', 'Zone Controller', 'Mid-Round Caller'],
      notes: 'Team captain and mid-round strategist. Known for disciplined post-plant utility timing and calm late-round clutch calls.'
    },
    {
      id: 'kroft',
      tag: 'KROFT',
      real: 'Mateo Alvarez',
      division: 'fps',
      divisionLabel: 'Tactical FPS',
      role: 'Sentinel / Anchor',
      kda: '1.26',
      winRate: '66%',
      acs: '212',
      impact: 85,
      clutch: 90,
      comms: 84,
      agents: ['Site Anchor', 'Flank Watch', 'Operator Flex'],
      notes: 'Solo-site defender holding high-pressure retake angles with minimal utility support during fictional tournament playoffs.'
    },
    {
      id: 'lyra',
      tag: 'LYRA',
      real: 'Hana Kwon',
      division: 'moba',
      divisionLabel: 'Arena MOBA',
      role: 'Mid Lane Carry',
      kda: '5.40',
      winRate: '73%',
      acs: '684 DPM',
      impact: 94,
      clutch: 87,
      comms: 86,
      agents: ['Control Mage', 'Roaming Assassin', 'Side-Lane Split'],
      notes: 'High-tempo mid-laner generating early objective priority and river skirmish advantages across fictional Bo3 series.'
    },
    {
      id: 'brick',
      tag: 'BRICK',
      real: 'Devon Mercer',
      division: 'moba',
      divisionLabel: 'Arena MOBA',
      role: 'Jungle / Engage',
      kda: '4.80',
      winRate: '70%',
      acs: '76% KP',
      impact: 89,
      clutch: 85,
      comms: 92,
      agents: ['Frontline Bruiser', 'Objective Smite', 'Vision Control'],
      notes: 'Early-game pathing specialist coordinating three-man dives and neutral objective setups with the support duo.'
    },
    {
      id: 'caliber',
      tag: 'CALIBER',
      real: 'Tarik Haddad',
      division: 'staff',
      divisionLabel: 'Coaching Staff',
      role: 'Head Tactical Coach',
      kda: '14-3',
      winRate: '82% Prep',
      acs: '9 Maps',
      impact: 95,
      clutch: 88,
      comms: 96,
      agents: ['VOD Telemetry', 'Draft Architecture', 'LAN Timeout Calls'],
      notes: 'Directs daily scrim review blocks, opponent tendency scouting, and academy promotion evaluations in Seoul & Berlin.'
    }
  ];

  var MATCHES = [
    {
      id: 'm1',
      status: 'upcoming',
      event: 'Pacific Circuit Playoffs · Bo5 (Demo)',
      date: 'SAT · 19:00 KST',
      opponent: 'VALKYRIE NINE',
      venue: 'Seoul Arena · Stage B (LAN)',
      score: 'UPCOMING',
      outcome: 'upcoming'
    },
    {
      id: 'm2',
      status: 'upcoming',
      event: 'Continental MOBA Cup · Bo3 (Demo)',
      date: 'TUE · 20:30 CET',
      opponent: 'SOLARIS FIVE',
      venue: 'Berlin Studio · Broadcast Desk',
      score: 'UPCOMING',
      outcome: 'upcoming'
    },
    {
      id: 'm3',
      status: 'upcoming',
      event: 'Academy Open Scrim Showcase · Bo3 (Demo)',
      date: 'FRI · 18:00 KST',
      opponent: 'NORTHSTAR ESC',
      venue: 'Online Regional Server',
      score: 'UPCOMING',
      outcome: 'upcoming'
    },
    {
      id: 'm4',
      status: 'results',
      event: 'Pacific Circuit Week 6 · Bo3 (Demo)',
      date: 'COMPLETED · 4 DAYS AGO',
      opponent: 'IRONWORKS GG',
      venue: 'Seoul Arena · Stage A (LAN)',
      score: 'WIN 2 - 0',
      outcome: 'win'
    },
    {
      id: 'm5',
      status: 'results',
      event: 'Continental MOBA Cup · Bo3 (Demo)',
      date: 'COMPLETED · 9 DAYS AGO',
      opponent: 'COBALT WARD',
      venue: 'Berlin Studio · Main Booth',
      score: 'WIN 2 - 1',
      outcome: 'win'
    },
    {
      id: 'm6',
      status: 'results',
      event: 'Mid-Season Invitational Group · Bo3 (Demo)',
      date: 'COMPLETED · 14 DAYS AGO',
      opponent: 'APEX HORIZON',
      venue: 'Seoul Arena · Stage B (LAN)',
      score: 'LOSS 1 - 2',
      outcome: 'loss'
    }
  ];

  var evalState = {
    game: 'fps',
    role: 'entry',
    hours: 'mid',
    tier: 'semi'
  };

  var selectedPlayerId = 'vexor';
  var activeRosterFilter = 'all';
  var activeMatchFilter = 'all';
  var dispatchMode = 'tryout';

  function applyTheme(theme) {
    var t = VALID_THEMES.indexOf(theme) !== -1 ? theme : 'broadcast';
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem(STORAGE_THEME, t);
    } catch (e) {}
    var btns = document.querySelectorAll('[data-theme-pick]');
    btns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-theme-pick') === t ? 'true' : 'false');
    });
  }

  function initTheme() {
    var saved = 'broadcast';
    try {
      saved = localStorage.getItem(STORAGE_THEME) || 'broadcast';
    } catch (e) {}
    applyTheme(saved);
    document.querySelectorAll('[data-theme-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-theme-pick'));
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;
    toggle.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
      });
    });
  }

  function initCountdown() {
    var dEl = document.getElementById('cdDays');
    var hEl = document.getElementById('cdHours');
    var mEl = document.getElementById('cdMins');
    var sEl = document.getElementById('cdSecs');
    if (!dEl || !hEl || !mEl || !sEl) return;

    // Deterministic demo countdown (~2d 14h 38m from load) so offline preview always ticks cleanly
    var remaining = (2 * 86400) + (14 * 3600) + (38 * 60) + 42;
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    function tick() {
      var d = Math.floor(remaining / 86400);
      var h = Math.floor((remaining % 86400) / 3600);
      var m = Math.floor((remaining % 3600) / 60);
      var s = remaining % 60;
      dEl.textContent = pad(d);
      hEl.textContent = pad(h);
      mEl.textContent = pad(m);
      sEl.textContent = pad(s);
      if (remaining > 0) remaining -= 1;
    }
    tick();
    setInterval(tick, 1000);
  }

  function renderSpotlight(playerId) {
    var p = ROSTER.find(function (item) { return item.id === playerId; }) || ROSTER[0];
    selectedPlayerId = p.id;
    var el = document.getElementById('spotlightPanel');
    if (!el) return;
    el.innerHTML =
      '<div class="spotlight-kicker">TACTICAL SCOUTING REPORT · ' + p.divisionLabel + '</div>' +
      '<h3 class="spotlight-name">' + p.tag + '</h3>' +
      '<div class="spotlight-meta">' + p.real + ' &middot; ' + p.role + ' (Illustrative Demo Profile)</div>' +
      '<div class="bar-group">' +
        '<div><div class="bar-row-head"><span>Stage Impact Index</span><span>' + p.impact + ' / 100</span></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + p.impact + '%"></div></div></div>' +
        '<div><div class="bar-row-head"><span>Clutch &amp; Late-Round Rating</span><span>' + p.clutch + ' / 100</span></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + p.clutch + '%"></div></div></div>' +
        '<div><div class="bar-row-head"><span>Comms &amp; Macro Sync</span><span>' + p.comms + ' / 100</span></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + p.comms + '%"></div></div></div>' +
      '</div>' +
      '<p class="spotlight-notes">' + p.notes + '</p>' +
      '<div class="agent-tags">' +
        p.agents.map(function (a) { return '<span class="agent-pill">' + a + '</span>'; }).join('') +
      '</div>' +
      '<a href="#tryouts" class="btn btn-secondary" style="width:100%">Evaluate Fit for This Role</a>';
  }

  function renderRoster() {
    var grid = document.getElementById('rosterGrid');
    var countEl = document.getElementById('rosterCount');
    if (!grid) return;
    var filtered = ROSTER.filter(function (p) {
      return activeRosterFilter === 'all' || p.division === activeRosterFilter;
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + filtered.length + ' of ' + ROSTER.length + ' fictional squad profiles';
    }
    grid.innerHTML = filtered.map(function (p) {
      var sel = p.id === selectedPlayerId;
      return (
        '<article class="player-card' + (sel ? ' is-selected' : '') + '">' +
          '<div class="player-top">' +
            '<div><div class="player-tag">' + p.tag + '</div><div class="player-real">' + p.real + '</div></div>' +
            '<span class="role-chip">' + p.role + '</span>' +
          '</div>' +
          '<div class="player-stats">' +
            '<div><span class="p-stat-val">' + p.kda + '</span><span class="p-stat-lbl">KDA / Rec</span></div>' +
            '<div><span class="p-stat-val">' + p.winRate + '</span><span class="p-stat-lbl">Split Win</span></div>' +
            '<div><span class="p-stat-val">' + p.acs + '</span><span class="p-stat-lbl">Output</span></div>' +
          '</div>' +
          '<button type="button" class="scout-btn" data-scout-id="' + p.id + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
            (sel ? 'Active in Scouting Panel' : 'Inspect Telemetry') +
          '</button>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-scout-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderSpotlight(btn.getAttribute('data-scout-id'));
        renderRoster();
      });
    });
  }

  function initRosterFilters() {
    document.querySelectorAll('[data-roster-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeRosterFilter = btn.getAttribute('data-roster-filter');
        document.querySelectorAll('[data-roster-filter]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        var first = ROSTER.find(function (p) {
          return activeRosterFilter === 'all' || p.division === activeRosterFilter;
        });
        if (first) renderSpotlight(first.id);
        renderRoster();
      });
    });
    renderSpotlight(selectedPlayerId);
    renderRoster();
  }

  function renderMatches() {
    var list = document.getElementById('matchList');
    if (!list) return;
    var filtered = MATCHES.filter(function (m) {
      return activeMatchFilter === 'all' || m.status === activeMatchFilter;
    });
    list.innerHTML = filtered.map(function (m) {
      var cls = m.outcome === 'win' ? 'score-win' : (m.outcome === 'loss' ? 'score-loss' : 'score-upcoming');
      return (
        '<article class="match-row">' +
          '<div>' +
            '<div class="match-meta-line"><span>' + m.event + '</span><span>&bull;</span><span>' + m.date + '</span></div>' +
            '<div class="match-teams">KESTREL FIVE vs ' + m.opponent + '</div>' +
            '<div class="match-venue">' + m.venue + '</div>' +
          '</div>' +
          '<div class="score-pill ' + cls + '">' + m.score + '</div>' +
        '</article>'
      );
    }).join('');
  }

  function initMatchFilters() {
    document.querySelectorAll('[data-match-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeMatchFilter = btn.getAttribute('data-match-filter');
        document.querySelectorAll('[data-match-filter]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderMatches();
      });
    });
    renderMatches();
  }

  function computeTryoutTrack() {
    var track = 'Academy Scrim Block B';
    var scrimLoad = '12–16 hrs / week (3 evening scrim blocks)';
    var focus = 'Map utility fundamentals, comms discipline & 2 VOD reviews/week';

    if (evalState.tier === 'top' && evalState.hours === 'high') {
      track = 'Main Roster Open Qualifier Trial';
      scrimLoad = '26–32 hrs / week (5 scrim blocks + LAN prep)';
      focus = 'Mid-round calling under stage pressure, live coach VOD debriefs';
    } else if (evalState.tier === 'top' || (evalState.tier === 'semi' && evalState.hours !== 'low')) {
      track = 'Academy Tier-2 Scrim Pool';
      scrimLoad = '18–24 hrs / week (4 scrim blocks + role coaching)';
      focus = 'Role synergy drills, draft pool expansion & weekly tournament cups';
    } else {
      track = 'Development & VOD Review Track';
      scrimLoad = '10–14 hrs / week (2 structured scrims + analyst notes)';
      focus = 'Mechanical consistency, positioning audit & team comms basics';
    }

    var gameLabel = evalState.game === 'fps' ? 'Tactical FPS 5v5' : 'Arena MOBA 5v5';
    var roleMap = {
      entry: 'Entry / Duelist',
      igl: 'IGL / Controller',
      flex: 'Flex / Support',
      anchor: 'Sentinel / Carry'
    };
    var roleLabel = roleMap[evalState.role] || 'Entry / Duelist';

    return {
      track: track,
      scrimLoad: scrimLoad,
      focus: focus,
      summary: track + ' | ' + gameLabel + ' — ' + roleLabel + ' (' + scrimLoad + ', illustrative)'
    };
  }

  function renderEvaluator() {
    var res = computeTryoutTrack();
    var titleEl = document.getElementById('evalTrackTitle');
    var loadEl = document.getElementById('evalScrimLoad');
    var focusEl = document.getElementById('evalFocus');
    if (titleEl) titleEl.textContent = res.track;
    if (loadEl) loadEl.textContent = res.scrimLoad;
    if (focusEl) focusEl.textContent = res.focus;
  }

  function initEvaluator() {
    document.querySelectorAll('[data-eval-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-eval-key');
        var val = btn.getAttribute('data-eval-val');
        evalState[key] = val;
        document.querySelectorAll('[data-eval-key="' + key + '"]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderEvaluator();
      });
    });

    var carryBtn = document.getElementById('carryEvalBtn');
    if (carryBtn) {
      carryBtn.addEventListener('click', function () {
        var res = computeTryoutTrack();
        var carriedEl = document.getElementById('carriedSummary');
        var notesEl = document.getElementById('dispatchNotes');
        if (carriedEl) carriedEl.textContent = res.summary;
        if (notesEl) notesEl.value = 'Illustrative Tryout Fit: ' + res.summary;
        setDispatchMode('tryout');
        var target = document.getElementById('contact');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    }
    renderEvaluator();
  }

  function setDispatchMode(mode) {
    dispatchMode = mode === 'fan' ? 'fan' : 'tryout';
    document.querySelectorAll('[data-dispatch-mode]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-dispatch-mode') === dispatchMode ? 'true' : 'false');
    });
    var roleField = document.getElementById('roleSelectWrap');
    var submitBtn = document.getElementById('dispatchSubmitBtn');
    if (roleField) {
      roleField.style.display = dispatchMode === 'tryout' ? 'block' : 'none';
    }
    if (submitBtn) {
      submitBtn.textContent = dispatchMode === 'tryout'
        ? 'Submit Academy Tryout Interest'
        : 'Join Kestrel Five Fan Club Dispatch';
    }
  }

  function initChecklistAndForm() {
    var boxes = document.querySelectorAll('[data-prep-check]');
    var countEl = document.getElementById('prepProgressText');
    var barEl = document.getElementById('prepProgressBar');

    function updatePrep() {
      var checked = 0;
      boxes.forEach(function (cb) { if (cb.checked) checked += 1; });
      if (countEl) countEl.textContent = checked + ' of ' + boxes.length + ' tryout prep items ready';
      if (barEl) barEl.style.width = Math.round((checked / boxes.length) * 100) + '%';
    }
    boxes.forEach(function (cb) {
      cb.addEventListener('change', updatePrep);
    });
    updatePrep();

    document.querySelectorAll('[data-dispatch-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setDispatchMode(btn.getAttribute('data-dispatch-mode'));
      });
    });
    setDispatchMode('tryout');

    var form = document.getElementById('dispatchForm');
    var statusEl = document.getElementById('dispatchStatus');
    if (!form || !statusEl) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('applicantName').value || '').trim();
      var email = (document.getElementById('applicantEmail').value || '').trim();
      var role = (document.getElementById('applicantRole').value || '').trim();

      if (!name || !email || email.indexOf('@') === -1) {
        statusEl.className = 'form-status is-visible is-error';
        statusEl.textContent = 'Please enter your gamer tag / full name and a valid contact email address.';
        return;
      }

      var code = 'K5-' + String(1000 + ((name.length * 317 + email.length * 91) % 8999));
      statusEl.className = 'form-status is-visible';
      if (dispatchMode === 'tryout') {
        statusEl.innerHTML =
          '<strong>Dispatch Ref: ' + code + '</strong> &mdash; Illustrative academy tryout inquiry logged for <strong>' +
          name.replace(/</g, '&lt;') + '</strong> (' + role.replace(/</g, '&lt;') +
          '). This is a front-end template demo; no live roster contract or server submission occurred.';
      } else {
        statusEl.innerHTML =
          '<strong>Dispatch Ref: ' + code + '</strong> &mdash; Fan club &amp; match-day watch-party interest recorded for <strong>' +
          name.replace(/</g, '&lt;') + '</strong>. Front-end template preview only; no external mailing list was triggered.';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMobileMenu();
    initCountdown();
    initRosterFilters();
    initMatchFilters();
    initEvaluator();
    initChecklistAndForm();
  });
})();
