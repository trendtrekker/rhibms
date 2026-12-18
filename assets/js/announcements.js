document.addEventListener('DOMContentLoaded', async () => {
  const hero = document.getElementById('hero-announcements');
  const section = document.getElementById('special-announcements');
  const list = document.getElementById('announcement-list');
  if (!hero || !section || !list) return;
  try {
    const response = await fetch('/api/site?kind=announcements');
    if (!response.ok) return;
    const { records } = await response.json();
    if (!records?.length) return;
    const label = document.createElement('p');
    label.className = 'special-announcement-label';
    label.textContent = 'Special announcements';
    hero.append(label);
    for (const record of records) {
      const link = document.createElement('a');
      link.href = '#announcement-' + record.id;
      link.textContent = record.title + ' →';
      hero.append(link);
      const article = document.createElement('article');
      article.id = 'announcement-' + record.id;
      const title = document.createElement('h3');
      title.textContent = record.title;
      const body = document.createElement('p');
      body.textContent = record.body;
      article.append(title, body);
      list.append(article);
    }
    hero.hidden = false;
    section.hidden = false;
  } catch {
    // Keep the normal homepage available while the announcements service retries on the next visit.
  }
});
