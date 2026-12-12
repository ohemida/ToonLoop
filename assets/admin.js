import {runtimeConfig} from './runtime-config.js';
import {createCloudRuntime} from './cloud-runtime.js';
import {privacyGate} from './privacy-choice.js';
import {applySavedLook} from './appearance.js';
import {avatarMarkup} from './avatar.js';
import {CATEGORIES, ZOOM} from '../core.js';
import {bannerClass, nameMarkup} from './cosmetics.js';

function escapeHtml(value) {
  const text = document.createElement('span');
  text.textContent = value;
  return text.innerHTML.replaceAll('"', '&quot;');
}
// Same theme and backdrop as the game (this browser's saved look).
applySavedLook();
await privacyGate();
const cloud = createCloudRuntime(runtimeConfig);
await cloud.start();
const status = document.querySelector('#status');
let search = '',
  openPlayer = null,
  data = null;
const joined = (value) => String(value).slice(0, 10);
function node(tag, text, cls) {
  const n = document.createElement(tag);
  if (text !== undefined && text !== null) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function btn(text, onClick, cls = '') {
  const b = node('button', text, cls);
  b.type = 'button';
  b.addEventListener('click', () => onClick(b));
  return b;
}
function request(path, payload) {
  return cloud.api(path, payload);
}
async function write(payload, button, message = 'Changes saved.') {
  if (button) button.disabled = true;
  try {
    const result = await request('/api/admin/action', payload);
    await load();
    status.textContent = typeof message === 'function' ? message(result) : message;
    return result;
  } catch (error) {
    status.textContent = error.message;
  } finally {
    if (button) button.disabled = false;
  }
}
const fmt = (n) => (n === null || n === undefined ? '—' : Number(n).toLocaleString('en-US'));
const PICTURE = {approved: 'Approved', pending: 'In review', private: 'Private', none: '—'};

const MAX_STREAK = 1_000_000_000;
function streakForm(player, name, mode, streak) {
  const form = node('form', null, 'row streak-form');
  const label = node('strong', name);
  const numberField = (name, value) => {
    const field = node('label', name);
    const input = node('input');
    input.type = 'number';
    input.min = '0';
    input.max = String(MAX_STREAK);
    input.step = '1';
    input.required = true;
    input.value = value;
    field.append(input);
    form.append(field);
    return input;
  };
  form.setAttribute('aria-label', name + ' streak');
  form.append(label);
  const current = numberField('Current', streak.current);
  const best = numberField('Best', streak.best);
  const save = node('button', 'Save ' + name + ' streak');
  save.type = 'submit';
  form.append(save);
  for (const input of [current, best]) input.addEventListener('input', () => best.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (best.valueAsNumber < current.valueAsNumber) {
      best.setCustomValidity('Best must be at least as high as current.');
      best.reportValidity();
      return;
    }
    write(
      {action: 'set-streak', userId: player.id, mode, current: current.valueAsNumber, best: best.valueAsNumber},
      save,
      name + ' streak saved.',
    );
  });
  return form;
}
function streakEditor(player) {
  const panel = node('div', null, 'admin-streak-editor');
  const loadStatus = node('p', 'Loading streaks…', 'muted small');
  loadStatus.setAttribute('role', 'status');
  panel.append(node('h3', 'Streaks'), loadStatus);
  request('/api/admin/action', {action: 'read-streaks', userId: player.id})
    .then(({daily, infinity}) => {
      loadStatus.remove();
      panel.append(streakForm(player, 'Daily', 'daily', daily), streakForm(player, 'Infinity', 'infinity', infinity));
    })
    .catch((error) => {
      loadStatus.textContent = error.message;
    });
  return panel;
}

// Correct a Daily score afterwards, e.g. when a question had a broken picture and a right answer counted as wrong.
function dailyScoreEditor(player) {
  const panel = node('div', null, 'admin-daily-score');
  const pick = node('form', null, 'row'),
    date = node('input'),
    load = node('button', 'Load score'),
    editor = node('div'),
    feedback = node('p', null, 'muted small');
  feedback.setAttribute('role', 'status');
  date.type = 'date';
  date.required = true;
  date.max = new Date().toISOString().slice(0, 10);
  date.setAttribute('aria-label', 'Daily date (UTC)');
  load.type = 'submit';
  pick.append(node('label', 'Daily date'), date, load);
  panel.append(
    node('h3', 'Daily score'),
    node(
      'p',
      'Change the points of single questions, for example after a broken picture. The leaderboard and the day’s stats update; shards and streaks stay as they are.',
      'muted small',
    ),
    pick,
    feedback,
    editor,
  );
  pick.addEventListener('submit', async (event) => {
    event.preventDefault();
    load.disabled = true;
    feedback.textContent = 'Loading…';
    editor.replaceChildren();
    try {
      const result = await request('/api/admin/action', {
        action: 'read-daily-score',
        userId: player.id,
        day: date.value,
      });
      feedback.textContent = '';
      editor.append(dailyScoreForm(player, result, feedback));
    } catch (error) {
      feedback.textContent = error.message;
    } finally {
      load.disabled = false;
    }
  });
  return panel;
}
function dailyScoreForm(player, result, feedback) {
  const form = node('form', null, 'daily-score-form'),
    inputs = [],
    total = node('strong');
  const sum = () =>
    inputs.reduce((a, {input}) => a + (Number.isSafeInteger(input.valueAsNumber) ? input.valueAsNumber : 0), 0);
  const update = () => (total.textContent = `Total ${fmt(sum())} (was ${fmt(result.score)})`);
  for (const category of result.categories) {
    const row = node('div', null, 'daily-score-row');
    row.append(node('span', NAMES[category.id] || category.name, 'daily-score-name'));
    const values = category.scores || [category.total];
    values.forEach((value, index) => {
      const field = node('label', category.scores ? (values.length > 1 ? 'Q' + (index + 1) : 'Points') : 'Total');
      const input = node('input');
      input.type = 'number';
      input.min = '0';
      input.max = String(category.scores ? category.questionMax : category.max);
      input.step = '1';
      input.required = true;
      input.value = value;
      input.addEventListener('input', update);
      field.append(input);
      // One click gives full points for a question that was judged wrong.
      if (category.scores) field.append(btn('Full', () => ((input.value = input.max), update()), 'ghost mini'));
      row.append(field);
      inputs.push({category, input});
    });
    form.append(row);
  }
  const save = node('button', 'Save Daily score');
  save.type = 'submit';
  const actions = node('div', null, 'row');
  actions.append(total, save);
  form.append(actions);
  update();
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const scores = {};
    for (const {category, input} of inputs) {
      const n = input.valueAsNumber;
      if (category.scores) (scores[category.id] ||= []).push(n);
      else scores[category.id] = n;
    }
    if (
      !confirm(`Change ${player.username}’s Daily score on ${result.day} from ${fmt(result.score)} to ${fmt(sum())}?`)
    )
      return;
    save.disabled = true;
    try {
      const saved = await request('/api/admin/action', {
        action: 'set-daily-score',
        userId: player.id,
        day: result.day,
        scores,
      });
      result.score = saved.score;
      update();
      feedback.textContent = `Saved: ${result.day} is now ${fmt(saved.score)} points (was ${fmt(saved.previous)}).`;
      status.textContent = feedback.textContent;
    } catch (error) {
      feedback.textContent = error.message;
    } finally {
      save.disabled = false;
    }
  });
  return form;
}

function overview() {
  const box = document.querySelector('#overview');
  box.replaceChildren();
  const players = data.players,
    admins = players.filter((p) => p.role === 'admin').length,
    pending = (data.pictures || []).length;
  const total = data.loops?.loops?.find((l) => l.loop === THIS_LOOP)?.players;
  for (const [label, value] of [
    [total === undefined ? 'Players shown' : `Players (${fmt(players.length)} shown)`, total ?? players.length],
    ['Admins', admins],
    ['Pictures waiting', pending],
    ['Bug reports', data.reports.length],
  ]) {
    const card = node('div', null, 'stat');
    card.append(node('strong', fmt(value)), node('span', label));
    box.append(card);
  }
  if (!data.ownerConfigured)
    box.append(
      node(
        'p',
        'Admin roles are locked: set the Edge Function secret TOONLOOP_OWNER_ID to the owner’s account id to promote or remove admins here.',
        'muted small',
      ),
    );
  const filter = document.querySelector('#filter-state');
  filter.className = 'filter-state ' + (data.moderation === 'configured' ? 'ok' : 'warn');
  filter.textContent =
    data.moderation === 'configured'
      ? '✓ Automatic picture safety filter is configured (OpenAI moderation). New pictures are checked on upload.'
      : '⚠ The automatic picture safety filter is NOT configured. Every new profile picture waits here until you approve it, so nobody else can see it yet. Add the OPENAI_API_KEY secret to the Supabase Edge Function to check pictures automatically.';
}

function playerCard(player) {
  const card = node('article', null, 'player' + (openPlayer === player.id ? ' open' : '')),
    head = node('button', null, 'player-head');
  head.type = 'button';
  card.className += bannerClass(player);
  card.dataset.player = player.id;
  const identity = node('span', null, 'admin-player-name');
  identity.innerHTML =
    avatarMarkup(player.username, null, escapeHtml, player.frame) +
    '<strong>' +
    nameMarkup(player.username, player, escapeHtml) +
    '</strong>';
  if (player.role === 'admin') identity.append(node('span', player.isOwner ? 'Owner' : 'Admin', 'badge admin'));
  head.setAttribute('aria-expanded', String(openPlayer === player.id));
  // Each cell carries its column name so phones can show it as a small label.
  const cell = (label, value, cls = '') => {
    const c = node('span', value, 'cell ' + cls);
    c.dataset.label = label;
    return c;
  };
  const picture = player.pictureStatus || 'none';
  head.append(
    identity,
    cell('Shards', fmt(player.shards), 'num'),
    cell('Best ∞', fmt(player.bestInfinity), 'num'),
    cell('Best daily', fmt(player.bestDaily), 'num'),
    cell('Picture', PICTURE[picture] || picture, 'pill pic-' + picture),
    cell('Joined', player.created ? joined(player.created) : '—', 'date'),
    node('span', '›', 'chevron'),
  );
  head.addEventListener('click', () => {
    openPlayer = openPlayer === player.id ? null : player.id;
    renderPlayers();
    document.querySelector(`[data-player="${player.id}"]`)?.scrollIntoView({block: 'nearest'});
  });
  card.append(head);
  if (openPlayer !== player.id) return card;
  const body = node('div', null, 'player-body');
  // shards
  const shards = node('form', null, 'row'),
    input = node('input'),
    save = node('button', 'Set balance'),
    add = node('input'),
    addBtn = node('button', 'Add / remove');
  input.type = 'number';
  input.min = '0';
  input.max = '1000000000';
  input.value = player.shards;
  input.setAttribute('aria-label', 'Shard balance');
  save.type = 'submit';
  add.type = 'number';
  add.placeholder = '+500 or -200';
  add.setAttribute('aria-label', 'Shards to add');
  addBtn.type = 'button';
  shards.addEventListener('submit', (e) => {
    e.preventDefault();
    write({action: 'set-shards', userId: player.id, shards: Number(input.value)}, save);
  });
  addBtn.addEventListener('click', () => {
    const amount = Number(add.value);
    if (!Number.isSafeInteger(amount) || !amount) {
      status.textContent = 'Enter a whole number like 500 or -200.';
      return;
    }
    write({action: 'add-shards', userId: player.id, amount}, addBtn, (r) => `Balance is now ◇ ${fmt(r.shards)}.`);
  });
  shards.append(node('label', 'Loop Shards'), input, save, add, addBtn);
  body.append(shards, streakEditor(player), dailyScoreEditor(player));
  // cosmetics
  const items = node('div', null, 'row'),
    select = node('select');
  select.setAttribute('aria-label', 'Cosmetic');
  for (const id of data.cosmetics || []) {
    const o = node('option', (player.owned.includes(id) ? '✓ ' : '') + id);
    o.value = id;
    select.append(o);
  }
  items.append(
    node('label', 'Cosmetics'),
    select,
    btn('Give item', (b) =>
      write(
        {action: 'grant-item', userId: player.id, item: select.value},
        b,
        `Gave ${select.value} to ${player.username}.`,
      ),
    ),
    btn(
      'Take away',
      (b) =>
        write(
          {action: 'revoke-item', userId: player.id, item: select.value},
          b,
          `Removed ${select.value} from ${player.username}.`,
        ),
      'ghost',
    ),
  );
  // Give everything of one type, or everything at once.
  const bulk = node('div', null, 'row admin-grant-all');
  const types = data.cosmeticTypes || {};
  const groups = [
    ['frame', 'frames'],
    ['title', 'titles'],
    ['name', 'name colours'],
    ['banner', 'banners'],
    ['effect', 'effects'],
  ].filter(([type]) => Object.values(types).includes(type));
  bulk.append(
    node('label', 'Give all'),
    ...groups.map(([type, label]) =>
      btn(
        label,
        (b) =>
          write(
            {action: 'grant-all', userId: player.id, type},
            b,
            (r) => `Gave ${player.username} all ${label} (${fmt(r.added)} new).`,
          ),
        'ghost',
      ),
    ),
    btn('Everything', (b) =>
      write(
        {action: 'grant-all', userId: player.id, type: 'all'},
        b,
        (r) => `Gave ${player.username} every cosmetic (${fmt(r.added)} new).`,
      ),
    ),
  );
  body.append(
    items,
    bulk,
    node(
      'p',
      `Owns ${player.owned.length} item(s): ${player.owned.join(', ') || 'none'} · Frame: ${player.frame}`,
      'muted small',
    ),
  );
  // account
  const rename = node('div', null, 'row'),
    name = node('input');
  name.value = player.username;
  name.setAttribute('aria-label', 'New username');
  name.maxLength = 24;
  rename.append(
    node('label', 'Username'),
    name,
    btn('Rename', (b) =>
      write({action: 'rename', userId: player.id, username: name.value.trim()}, b, 'Username changed.'),
    ),
  );
  body.append(rename);
  const tools = node('div', null, 'row wrap');
  tools.append(node('label', 'Tools'));
  // Only the owner can promote or demote administrators; the owner cannot be demoted.
  if (data.isOwner && !player.isOwner)
    tools.append(
      btn(
        player.role === 'admin' ? 'Remove admin' : 'Make admin',
        (b) => {
          if (
            confirm(
              `${player.role === 'admin' ? 'Remove' : 'Give'} administrator access ${player.role === 'admin' ? 'from' : 'to'} ${player.username}?`,
            )
          )
            write({action: 'set-admin', userId: player.id, admin: player.role !== 'admin'}, b);
        },
        'ghost',
      ),
    );
  tools.append(
    btn(
      'Reset today’s daily',
      (b) => {
        if (confirm(`Let ${player.username} play today’s daily again? Today’s daily score is removed.`))
          write({action: 'reset-daily', userId: player.id}, b, 'Today’s daily was reset.');
      },
      'ghost',
    ),
  );
  if (player.pictureStatus) {
    if (player.pictureStatus !== 'approved')
      tools.append(
        btn(
          'Approve picture',
          (b) => write({action: 'picture-approve', userId: player.id}, b, 'Picture approved.'),
          'ghost',
        ),
      );
    tools.append(
      btn(
        'Delete picture',
        (b) => {
          if (confirm('Delete this profile picture?'))
            write({action: 'remove-picture', userId: player.id}, b, 'Picture deleted.');
        },
        'ghost danger',
      ),
    );
  }
  for (const [mode, label] of [
    ['infinity', 'Clear Infinity scores'],
    ['daily', 'Clear daily scores'],
    ['all', 'Clear all scores'],
  ])
    tools.append(
      btn(
        label,
        (b) => {
          if (confirm(`${label} for ${player.username}? This removes them from the leaderboards and cannot be undone.`))
            write({action: 'clear-scores', userId: player.id, mode}, b, 'Scores removed.');
        },
        'ghost danger',
      ),
    );
  const meta = node(
    'p',
    `Account id ${player.id}${player.created ? ' · joined ' + joined(player.created) : ''} `,
    'muted small',
  );
  meta.append(
    btn(
      'Copy id',
      (b) =>
        navigator.clipboard
          .writeText(player.id)
          .then(() => (b.textContent = 'Copied'))
          .catch(() => (status.textContent = 'Copying is blocked in this browser.')),
      'ghost mini',
    ),
  );
  body.append(tools, meta);
  card.append(body);
  return card;
}

function pictures() {
  const box = document.querySelector('#pictures');
  box.replaceChildren();
  const list = (data.pictures || []).filter((p) => /^data:image\/(png|jpeg|webp);base64,/.test(p.pictureUrl));
  const actions = document.querySelector('#picture-actions');
  actions.replaceChildren();
  if (list.some((p) => !p.reviewId)) {
    actions.append(
      btn(`Approve all pending pictures`, (b) => {
        if (confirm('Approve every picture shown here? Only do this after looking at them.'))
          write({action: 'picture-approve-all'}, b, (r) => `${r.approved} picture(s) approved.`);
      }),
    );
    if (data.moderation === 'configured')
      actions.append(
        btn(
          'Run safety filter again',
          (b) =>
            write(
              {action: 'picture-recheck'},
              b,
              (r) => `${r.approved} approved · ${r.rejected} removed · ${r.waiting} still waiting.`,
            ),
          'ghost',
        ),
      );
  }
  for (const picture of list) {
    const article = node('article', null, 'picture' + bannerClass(picture));
    article.innerHTML = avatarMarkup(picture.username, picture.pictureUrl, escapeHtml, picture.frame, {
      variant: 'admin-review-avatar',
      alt: 'Profile picture of ' + picture.username,
    });
    const name = node('h3');
    name.innerHTML = nameMarkup(picture.username, picture, escapeHtml);
    const feedback = node('p', null, 'picture-feedback');
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    const decide = async (approve) => {
      const controls = article.querySelectorAll('button');
      controls.forEach((b) => (b.disabled = true));
      feedback.textContent = approve ? 'Approving…' : 'Rejecting…';
      try {
        await request('/api/admin/action', {
          action: picture.reviewId
            ? approve
              ? 'picture-review-approve'
              : 'picture-review-reject'
            : approve
              ? 'picture-approve'
              : 'picture-reject',
          userId: picture.userId,
          reviewId: picture.reviewId,
        });
        feedback.textContent = approve ? 'Approved.' : 'Rejected.';
        try {
          await load();
          status.textContent = approve ? 'Picture approved.' : 'Picture rejected.';
        } catch {
          feedback.textContent = approve
            ? 'Approved. Reload the page to refresh the list.'
            : 'Rejected. Reload the page to refresh the list.';
        }
      } catch (error) {
        feedback.textContent = 'Could not ' + (approve ? 'approve' : 'reject') + ': ' + error.message;
        controls.forEach((b) => (b.disabled = false));
      }
    };
    article.append(
      name,
      ...(picture.reviewId ? [node('p', 'Manual review requested', 'muted small')] : []),
      btn('Approve', () => decide(true)),
      btn(
        'Reject',
        () => {
          if (
            confirm(
              picture.reviewId
                ? 'Reject this request? The current picture will remain unchanged.'
                : 'Delete this profile picture?',
            )
          )
            decide(false);
        },
        'ghost danger',
      ),
      feedback,
    );
    box.append(article);
  }
  if (!list.length) box.append(node('p', 'No pictures are waiting for review.', 'muted'));
}

let reportCategory = '';
function reports() {
  const box = document.querySelector('#reports'),
    actions = document.querySelector('#report-actions');
  const all = data.reports || [],
    categories = [...new Set(all.map((r) => r.category).filter(Boolean))].sort();
  if (reportCategory && !categories.includes(reportCategory)) reportCategory = '';
  actions.replaceChildren();
  if (categories.length > 1) {
    const select = node('select');
    select.setAttribute('aria-label', 'Filter bug reports by category');
    for (const [value, label] of [
      ['', `All categories (${all.length})`],
      ...categories.map((c) => [c, `${c} (${all.filter((r) => r.category === c).length})`]),
    ]) {
      const option = node('option', label);
      option.value = value;
      option.selected = value === reportCategory;
      select.append(option);
    }
    select.addEventListener('change', () => {
      reportCategory = select.value;
      reports();
    });
    actions.append(select);
  }
  if (all.length)
    actions.append(
      btn(
        'Delete all',
        (b) => {
          if (confirm(`Permanently delete all ${all.length} bug report(s)?`))
            write({action: 'delete-reports'}, b, (r) => `${fmt(r.deleted)} report(s) deleted.`);
        },
        'ghost danger',
      ),
    );
  box.replaceChildren();
  const list = reportCategory ? all.filter((r) => r.category === reportCategory) : all;
  for (const report of list) {
    const article = node('article', null, 'report');
    article.append(
      node('h3', report.title),
      node(
        'p',
        `${report.id} · ${report.category} · ${new Date(report.created * 1000).toISOString().slice(0, 16).replace('T', ' ')} UTC`,
        'muted small',
      ),
    );
    for (const [label, key] of [
      ['Steps', 'steps'],
      ['Expected', 'expected'],
      ['Actual', 'actual'],
    ])
      if (report[key]) article.append(node('h4', label), node('p', report[key]));
    const diagnostics = Object.entries(report.diagnostics || {}).filter(([, v]) => v !== null && v !== '');
    if (diagnostics.length) {
      const details = node('details', null, 'report-diagnostics');
      details.append(node('summary', 'Device details'));
      const dl = node('dl');
      for (const [key, value] of diagnostics)
        dl.append(node('dt', key), node('dd', typeof value === 'object' ? JSON.stringify(value) : String(value)));
      details.append(dl);
      article.append(details);
    }
    article.append(
      btn(
        'Delete report',
        (b) => {
          if (confirm('Permanently delete this bug report?'))
            write({action: 'delete-report', reportId: report.id}, b, 'Report deleted.');
        },
        'ghost danger',
      ),
    );
    box.append(article);
  }
  if (!list.length) box.append(node('p', 'No bug reports.', 'muted'));
}

const ACTIONS = {
  'set-streak': 'set streak',
  'set-shards': 'set shards',
  'add-shards': 'changed shards',
  'grant-item': 'gave item',
  'revoke-item': 'took item',
  'grant-all': 'gave all cosmetics',
  rename: 'renamed',
  'set-admin': 'changed admin access',
  'reset-daily': 'reset the daily',
  'clear-scores': 'cleared scores',
  'remove-picture': 'deleted picture',
  'picture-approve': 'approved picture',
  'picture-reject': 'rejected picture',
  'picture-review-approve': 'approved picture',
  'picture-review-reject': 'rejected picture request',
  'picture-approve-all': 'approved all pictures',
  'picture-recheck': 're-ran the safety filter',
  'delete-report': 'deleted a bug report',
  'delete-reports': 'deleted all bug reports',
};
function adminLog() {
  const section = document.querySelector('#log-section');
  section.hidden = !Array.isArray(data.adminLog);
  if (section.hidden) return;
  const box = document.querySelector('#admin-log');
  box.replaceChildren();
  for (const entry of data.adminLog) {
    const row = node('li');
    const when = node('time', entry.at ? entry.at.slice(0, 16).replace('T', ' ') : '', 'muted');
    if (entry.at) when.dateTime = entry.at;
    const detail = Object.entries(entry.detail || {})
      .map(([k, v]) => `${k} ${typeof v === 'number' ? fmt(v) : v}`)
      .join(', ');
    row.append(
      when,
      node('strong', entry.actorName || 'Admin'),
      node('span', ACTIONS[entry.action] || entry.action),
      ...(entry.target ? [node('strong', entry.targetName || 'deleted player')] : []),
      ...(detail ? [node('span', detail, 'muted')] : []),
    );
    box.append(row);
  }
  if (!data.adminLog.length) box.append(node('li', 'No changes yet.', 'muted'));
}

const LOOP_NAMES = {aniloop: 'AniLoop', gameloop: 'GameLoop', toonloop: 'ToonLoop'};
const THIS_LOOP = 'toonloop';
function loops() {
  const section = document.querySelector('#loops-section'),
    stats = data.loops;
  section.hidden = !stats?.loops?.length;
  if (section.hidden) return;
  const table = node('table', null, 'loop-table'),
    head = node('tr');
  for (const label of ['Loop', 'Players', 'New (7 days)', 'Active (7 days)', 'Dailies today', 'Dailies (7 days)'])
    head.append(node('th', label));
  table.append(head);
  for (const loop of stats.loops) {
    const row = node('tr');
    row.append(node('td', LOOP_NAMES[loop.loop] || loop.loop));
    for (const key of ['players', 'newPlayers7d', 'active7d', 'dailiesToday', 'dailies7d'])
      row.append(node('td', fmt(loop[key] || 0)));
    table.append(row);
  }
  const note = node(
    'p',
    `${fmt(stats.logins || 0)} login(s) in total · ${fmt(stats.multiLoop || 0)} play more than one Loop`,
    'muted small',
  );
  // Six columns do not fit a phone: the table scrolls sideways inside its card instead of overflowing it.
  const scroller = node('div', null, 'loop-table-scroll');
  scroller.append(table);
  document.querySelector('#loops').replaceChildren(scroller, note);
}
// Sorting happens in the browser on the players already loaded; null keeps the server order (newest first).
const SORTS = {
  username: (p) => p.username.toLowerCase(),
  shards: (p) => p.shards,
  bestInfinity: (p) => p.bestInfinity ?? -1,
  bestDaily: (p) => p.bestDaily ?? -1,
  created: (p) => String(p.created || ''),
};
let sort = null;
function columnHeader() {
  const header = node('div', null, 'player-columns');
  header.setAttribute('role', 'row');
  for (const [key, label, cls] of [
    ['username', 'Player', ''],
    ['shards', 'Shards', 'num'],
    ['bestInfinity', 'Best ∞', 'num'],
    ['bestDaily', 'Best daily', 'num'],
    [null, 'Picture', ''],
    ['created', 'Joined', 'date'],
  ]) {
    if (!key) {
      header.append(node('span', label, 'col'));
      continue;
    }
    const active = sort?.key === key;
    const b = btn(
      label + (active ? (sort.dir === 1 ? ' ↑' : ' ↓') : ''),
      () => {
        // Text sorts A→Z first, numbers and dates highest/newest first; a third click returns to the default.
        const first = key === 'username' ? 1 : -1;
        sort = !active ? {key, dir: first} : sort.dir === first ? {key, dir: -first} : null;
        renderPlayers();
      },
      'col sort ' + cls + (active ? ' active' : ''),
    );
    b.setAttribute('aria-sort', active ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none');
    header.append(b);
  }
  header.append(node('span', '', 'col'));
  return header;
}
function renderPlayers() {
  const list = document.querySelector('#players');
  let players = data.players;
  if (sort) {
    const value = SORTS[sort.key];
    players = [...players].sort((a, b) => (value(a) > value(b) ? 1 : value(a) < value(b) ? -1 : 0) * sort.dir);
  }
  list.replaceChildren(columnHeader(), ...players.map(playerCard));
  if (!players.length) list.append(node('p', 'No players match this search.', 'muted'));
}
function render() {
  overview();
  loops();
  renderPlayers();
  pictures();
  reports();
  adminLog();
}
// Only the newest request may draw: a slow answer to an older search must not replace a newer one.
let loadCount = 0;
async function load() {
  const ticket = ++loadCount;
  const result = await request('/api/admin' + (search ? '?' + new URLSearchParams({q: search}) : ''));
  if (ticket !== loadCount) return;
  data = result;
  data.players = data.players.map((p) => ({
    owned: [],
    frame: 'classic',
    bestInfinity: null,
    bestDaily: null,
    pictureStatus: null,
    ...p,
  }));
  status.textContent = `Signed in as administrator · ${data.players.length} player(s) shown`;
  document.querySelector('#updated').textContent =
    'Updated ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
  render();
  document.querySelector('#content').hidden = false;
}
// Category names and icons come from the game itself, so renamed categories (e.g. GameLoop's Artwork and
// Covers) show up here too. Zoom has no icon of its own in core.js.
const NAMES = Object.fromEntries([...CATEGORIES, ZOOM].map((c) => [c.id, `${c.icon || '⌕'} ${c.name}`]));
const thumb = (src) => {
  if (!src || !/^https:\/\//.test(src)) return null;
  const img = node('img');
  img.loading = 'lazy';
  img.alt = '';
  img.src = /^https:\/\/(s4\.anilist\.co|image\.tmdb\.org)\//.test(src)
    ? `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=160&output=webp`
    : src;
  img.addEventListener(
    'error',
    () => {
      if (img.src !== src) img.src = src;
    },
    {once: true},
  );
  return img;
};
async function showDaily(button) {
  const box = document.querySelector('#daily-answers');
  if (!box.hidden) {
    box.hidden = true;
    button.textContent = 'Show answers';
    return;
  }
  button.disabled = true;
  try {
    const result = await request('/api/admin/daily');
    box.replaceChildren(node('p', `Daily for ${result.day} (UTC)`, 'muted small'));
    for (const category of result.categories) {
      const group = node('div', null, 'daily-category');
      group.append(node('h3', NAMES[category.id] || category.id));
      category.rounds.forEach((round, i) => {
        const row = node('div', null, 'daily-round');
        row.append(node('span', `Q${i + 1}${round.level ? ' · ' + round.level : ''}`, 'muted small'));
        if (round.characters) {
          const list = node('div', null, 'daily-characters');
          for (const c of round.characters) {
            const item = node('div', null, 'daily-character'),
              img = thumb(c.image);
            if (img) item.append(img);
            item.append(node('strong', c.name), node('small', c.anime));
            list.append(item);
          }
          row.append(list);
        } else {
          const img = thumb(round.image),
            text = node('div');
          text.append(node('strong', round.anime));
          const sub = [
            round.original !== round.anime ? round.original : '',
            round.detail || (round.year ? String(round.year) : ''),
          ]
            .filter(Boolean)
            .join(' · ');
          if (sub) text.append(node('small', sub));
          if (img) row.append(img);
          row.append(text);
        }
        group.append(row);
      });
      box.append(group);
    }
    box.hidden = false;
    button.textContent = 'Hide answers';
  } catch (error) {
    status.textContent = error.message;
    box.replaceChildren(node('p', 'Could not load the answers: ' + error.message, 'filter-state warn'));
    box.hidden = false;
  } finally {
    button.disabled = false;
  }
}
document.querySelector('#daily-toggle').addEventListener('click', (e) => showDaily(e.currentTarget));
document.querySelector('#refresh').addEventListener('click', async (e) => {
  const b = e.currentTarget;
  b.disabled = true;
  try {
    await load();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    b.disabled = false;
  }
});
let timer;
document.querySelector('#player-search').addEventListener('input', (e) => {
  search = e.target.value.trim();
  clearTimeout(timer);
  timer = setTimeout(
    () =>
      load().catch((error) => {
        status.textContent = error.message;
      }),
    300,
  );
});
try {
  await load();
} catch (error) {
  status.textContent = error.message;
  document.querySelector('#content').hidden = true;
}
