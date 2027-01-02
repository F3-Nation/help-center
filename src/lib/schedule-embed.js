// Copied verbatim into the embed. Keep it independent of the help center.
(async () => {
  const host = document.currentScript.previousElementSibling;
  const { region, title, color, website, hide } = host.dataset;
  const root = host.attachShadow({ mode: 'open' });
  function add(parent, tag, text, className = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    parent.append(node);
    return node;
  }

  add(root, 'style', `
    :host { display:block; color-scheme:light; }
    section { display:flex; flex-direction:column; max-height:var(--f3-height,none); box-sizing:border-box;
      font:15px/1.45 system-ui,sans-serif; color:#172831; background:white;
      border:1px solid #d4dce0; border-radius:12px; overflow:hidden; overflow-wrap:anywhere }
    header, .day, article { padding:12px 16px }
    header { color:white; font-weight:750; font-size:21px; background:#17364a }
    header a { color:inherit; text-underline-offset:4px }
    small { display:block; font-size:11px; letter-spacing:.14em; margin-bottom:3px }
    main { max-height:390px; overflow:auto }
    .day { background:#edf2f5; font-weight:700; font-size:14px; padding-block:7px }
    article { display:grid; grid-template-columns:5.2em 1fr; gap:4px; border-bottom:1px solid #e3e9ed }
    time { font-weight:650; font-variant-numeric:tabular-nums; font-size:14px }
    .detail { color:#475b68; font-size:14px }
    span { display:inline-block; margin:5px 5px 0 0; padding:2px 7px; border-radius:5px;
      background:#daf4ea; color:#155744; font-weight:650; font-size:12px }
    .closed { color:#95202a; background:#ffe5e5 }
    .changed { color:#714006; background:#fff0c8 }
    p { margin:16px }
  `);
  const card = add(root, 'section', '');
  const header = add(card, 'header', '');
  header.style.backgroundColor = color;
  add(header, 'small', 'WORKOUT SCHEDULE');
  if (website && /^https:\/\//i.test(website)) {
    const link = add(header, 'a', title + ' ↗');
    link.href = website;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else header.append(title);

  const list = add(card, 'main', '');
  list.tabIndex = 0;
  list.setAttribute('aria-label', 'Upcoming workouts');
  const status = add(list, 'p', 'Loading workouts…');
  status.setAttribute('role', 'status');
  try {
    const today = new Date().toLocaleDateString('sv-SE');
    const query = new URLSearchParams({ regionOrgId: region, startDate: today, limit: '150' });
    const response = await fetch('https://api.f3nation.com/v1/event-instance/calendar-home-schedule?' + query,
      { credentials: 'omit' });
    if (!response.ok) throw new Error();
    const { events } = await response.json();
    let day;
    for (const event of events) {
      const closed = event.seriesException === 'closed';
      if (closed && hide === 'true') continue;
      if (day !== event.startDate) {
        day = event.startDate;
        const date = new Date(day + 'T12:00:00').toLocaleDateString('en-US',
          { weekday: 'long', month: 'short', day: 'numeric' });
        add(list, 'div', (day === today ? 'Today · ' : '') + date, 'day');
      }
      const row = add(list, 'article', '');
      const time = event.startTime;
      const hour = Number(time?.slice(0, 2));
      add(row, 'time', time ? (hour % 12 || 12) + ':' + time.slice(2) + (hour < 12 ? ' AM' : ' PM') : 'TBD');
      const info = add(row, 'div', '');
      add(info, closed ? 's' : 'strong', [event.orgName, event.name].filter(Boolean).join(' · '));
      const types = event.eventTypes.map(type => type.name).join(', ');
      if (types) add(info, 'div', types, 'detail');
      if (closed) add(info, 'span', 'Closed', 'closed');
      else {
        if (event.seriesException === 'different-time') add(info, 'span', 'Time changed', 'changed');
        add(info, 'span', event.plannedQs ? 'Q: ' + event.plannedQs : 'Q open');
        if (event.hasPreblast) add(info, 'span', 'Preblast');
      }
    }
    if (day) status.remove();
    else status.textContent = 'No upcoming workouts to show.';
  } catch {
    list.replaceChildren(status);
    status.textContent = 'Could not load workouts. Refresh the page to try again.';
  }
})();
