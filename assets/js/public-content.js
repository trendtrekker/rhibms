document.addEventListener('DOMContentLoaded', () => {
  const host = document.getElementById('public-records');
  if (!host) return;
  const kind = host.dataset.kind;
  const status = document.getElementById('content-status');
  const search = document.getElementById('content-search');
  const retry = document.getElementById('content-retry');
  let records = [];

  function element(tag,text,className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function render() {
    const query = search?.value.toLowerCase().trim() || '';
    host.replaceChildren();
    let visible = records.filter(row => [row.name,row.role,row.department,row.title,row.summary,row.body,row.date_label,row.details].join(' ').toLowerCase().includes(query));
    if (host.dataset.limit) visible = visible.slice(0,Number(host.dataset.limit));
    for (const row of visible) {
      const card = element('article','','card');
      if (kind === 'staff') {
        card.append(element('h2',row.name));
        for (const key of ['role','department','qualifications']) {
          if (row[key]) card.append(element('p',row[key],key === 'department' ? 'muted' : ''));
        }
      } else if (kind === 'calendar') {
        card.append(element('p',row.date_label,'muted'),element('h2',row.title));
        if (row.details) card.append(element('p',row.details,'article-text'));
        if (row.office) card.append(element('p','Office responsible · ' + row.office,'muted'));
      } else {
        if (row.image_id) {
          const image = element('img');
          image.src = '/api/site?kind=image&id=' + row.image_id;
          image.alt = row.image_alt;
          image.loading = 'lazy';
          card.append(image);
        }
        card.id = 'news-' + row.id;
        if (row.published_at) {
          const posted = new Date(row.published_at);
          const time = element('time', 'Posted ' + new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Africa/Douala', day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit', hour12: false
          }).format(posted) + ' WAT', 'muted');
          time.dateTime = posted.toISOString();
          card.append(time);
        } else if (row.published_date) {
          card.append(element('p',String(row.published_date).slice(0,10),'muted'));
        }
        card.append(element('h2',row.title),element('p',row.summary));
        if (host.dataset.limit) {
          const link = element('a','Read article');
          link.href = '/news.html#news-' + row.id;
          card.append(link);
        } else {
          card.append(element('div',row.body,'article-text'));
        }
      }
      host.append(card);
    }
    status.textContent = visible.length ? '' : query ? 'No matching records.' : kind === 'news' ? 'News updates will appear here when published.' : 'No published records are available.';
    if (kind === 'news' && location.hash && !host.dataset.limit) {
      const target = document.getElementById(location.hash.slice(1));
      target?.scrollIntoView();
    }
  }
  async function load() {
    status.textContent = 'Loading…';
    retry.hidden = true;
    try {
      const response = await fetch('/api/site?kind=' + kind);
      const body = await response.json();
      if (!response.ok) throw Error(body.error || 'Could not load this section.');
      records = body.records;
      render();
    } catch (error) {
      status.textContent = error.message;
      retry.hidden = false;
    }
  }
  search?.addEventListener('input',render);
  retry.addEventListener('click',load);
  load();
});
