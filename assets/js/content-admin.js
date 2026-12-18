document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('rhibms_admin_token');
  if (!token) { location.replace('/admin/login'); return; }
  const definitions = {
    announcements: [['title','Announcement title','text',true],['body','Announcement message','textarea',true]],
    staff: [['name','Full name','text',true],['role','Position / role'],['department','Department'],['qualifications','Qualifications']],
    calendar: [['title','Activity','text',true],['date_label','Date or period as published','text',true],['start_date','Start date (optional)','date'],['end_date','End date (optional)','date'],['details','Details','textarea'],['office','Office responsible']],
    news: [['title','Headline','text',true],['summary','Short summary','textarea'],['body','Article text','textarea',true],['published_at','Date and time posted (Cameroon time)','datetime-local'],['image_alt','Picture description']]
  };
  const statuses = ['received','under_review','awaiting_documents','completed','closed'];
  const list = document.getElementById('manager-list');
  const editor = document.getElementById('manager-editor');
  const status = document.getElementById('manager-status');
  const search = document.getElementById('manager-search');
  let kind = 'staff';
  let records = [];
  let selected = null;
  let dirty = false;
  let saving = false;
  let offset = 0;
  let loadId = 0;
  let editorId = 0;

  function el(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }
  function message(text, error = false) {
    status.hidden = !text;
    status.textContent = text;
    status.classList.toggle('error', error);
  }
  async function request(url, options = {}) {
    const response = await fetch(url, { ...options, headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } });
    if (response.status === 401) { localStorage.removeItem('rhibms_admin_token'); location.replace('/admin/login'); throw Error('Please sign in again.'); }
    const body = await response.json();
    if (!response.ok) throw Error(body.error || 'The operation failed. Please retry.');
    return body;
  }
  function canLeave() {
    return !saving && (!dirty || confirm('Discard your unsaved changes?'));
  }
  function renderList() {
    list.replaceChildren();
    const term = search.value.toLowerCase().trim();
    const visible = records.filter(row => kind === 'wes' || [row.name,row.title,row.role,row.department,row.details,row.date_label,row.body].join(' ').toLowerCase().includes(term));
    if (!visible.length) list.append(el('p','No records found.'));
    for (const row of visible) {
      const button = el('button', row.name || row.title || row.full_name);
      button.type = 'button';
      button.setAttribute('aria-current', String(selected?.id === row.id));
      button.append(el('small', kind === 'wes' ? row.wes_reference + ' · ' + row.status.replaceAll('_',' ') : row.published ? 'Published' : 'Draft'));
      button.addEventListener('click', () => { if (canLeave()) openEditor(row); });
      list.append(button);
    }
  }
  function field(form, name, title, type = 'text', required = false, value = '') {
    const label = el('label', title + (required ? ' *' : ''));
    label.htmlFor = 'edit-' + name;
    const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
    input.name = name;
    input.id = label.htmlFor;
    if (type !== 'textarea') input.type = type;
    input.maxLength = name === 'body' ? 30000 : name === 'admin_notes' ? 10000 : 3000;
    input.required = required;
    input.value = value || '';
    form.append(label, input);
    return input;
  }
  function openEditor(row = null) {
    selected = row;
    editorId++;
    const currentEditor = editorId;
    dirty = false;
    editor.replaceChildren();
    renderList();
    const form = el('form');
    if (kind === 'announcements') form.append(el('p','Published announcements appear in the homepage hero and the announcements section. Unpublish them when they are no longer needed.','muted'));
    const heading = el('h2', kind === 'wes' ? 'Verification request' : row ? 'Edit record' : 'New record');
    form.append(heading);
    let imageId = row?.image_id || null;
    let uploadPending = false;
    if (kind === 'wes') {
      const details = el('dl', '', 'request-detail');
      for (const [key, label] of [['reference','Request reference'],['full_name','Full name'],['email','Email'],['student_number','Student number'],['wes_reference','WES reference'],['programme','Programme'],['graduation_year','Graduation year'],['details','Request details'],['created_at','Received']]) {
        details.append(el('dt', label),el('dd', String(row[key] || '—')));
      }
      form.append(details);
      const statusLabel = el('label','Request status');
      statusLabel.htmlFor = 'edit-status';
      const select = el('select');
      select.id = statusLabel.htmlFor;
      select.name = 'status';
      for (const state of statuses) select.append(new Option(state.replaceAll('_',' '),state));
      select.value = row.status;
      form.append(statusLabel,select);
      field(form,'admin_notes','Internal notes','textarea',false,row.admin_notes);
    } else {
      for (const [key,label,type,required] of definitions[kind]) {
        let value = row?.[key];
        if (type === 'date') value = value ? String(value).slice(0,10) : key === 'published_date' ? new Date().toISOString().slice(0,10) : '';
        if (type === 'datetime-local') {
          value = value ? new Date(new Date(value).getTime() + 60 * 60 * 1000).toISOString().slice(0,16) : '';
        }
        field(form,key,label,type,required,value);
      }
      if (kind === 'news') {
        form.append(el('p','Leave the posting time blank to use the time the article is first published.','muted'));
        const label = el('label','News picture');
        label.htmlFor = 'news-picture';
        const upload = el('input');
        upload.id = label.htmlFor;
        upload.type = 'file';
        upload.accept = 'image/jpeg,image/png,image/webp';
        const preview = el('img','','preview');
        preview.alt = 'News image preview';
        preview.hidden = !imageId;
        if (row?.image_id) {
          preview.hidden = true;
          request('/api/admin/manage?kind=image&id=' + row.image_id).then(image => {
            if (currentEditor === editorId && imageId === row.image_id) {
              preview.src = 'data:' + image.mime + ';base64,' + image.data;
              preview.hidden = false;
            }
          }).catch(() => {});
        }
        const feedback = el('p', imageId ? 'A picture is saved with this article.' : 'Choose a picture to upload.','muted');
        feedback.setAttribute('role','status');
        upload.addEventListener('change', async () => {
          const file = upload.files[0];
          if (!file) return;
          uploadPending = true;
          dirty = true;
          save.disabled = true;
          feedback.textContent = 'Preparing and uploading picture…';
          try {
            if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 15000000) throw Error('Choose a JPEG, PNG or WebP picture up to 15 MB.');
            const bitmap = await createImageBitmap(file);
            const canvas = document.createElement('canvas');
            const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
            canvas.width = Math.max(1,Math.round(bitmap.width * scale));
            canvas.height = Math.max(1,Math.round(bitmap.height * scale));
            canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
            bitmap.close();
            const dataUrl = canvas.toDataURL('image/jpeg',0.82);
            const data = dataUrl.split(',')[1];
            if (data.length > 1400000) throw Error('This picture is too large. Choose a smaller image.');
            const result = await request('/api/admin/manage?kind=image',{method:'POST',body:JSON.stringify({mime:'image/jpeg',data})});
            if (currentEditor !== editorId) return;
            imageId = result.id;
            preview.src = dataUrl;
            preview.hidden = false;
            feedback.textContent = 'Picture uploaded. Save the article to attach it.';
          } catch (error) { feedback.textContent = error.message; }
          finally { uploadPending = false; save.disabled = false; }
        });
        const remove = el('button','Remove picture','secondary');
        remove.type = 'button';
        remove.addEventListener('click',() => {
          if (uploadPending) return;
          imageId = null; preview.hidden = true; dirty = true;
          feedback.textContent = 'Picture removed. Save the article to confirm.';
        });
        form.append(label,upload,preview,feedback,remove);
      }
      const publishLabel = el('label','','check');
      const publish = el('input');
      publish.type = 'checkbox';
      publish.name = 'published';
      publish.checked = row?.published || false;
      publishLabel.append(publish,document.createTextNode('Published on the website'));
      form.append(publishLabel);
      form.append(el('p','Uncheck Published and save to remove a record from the public page.','muted'));
    }
    const save = el('button','Save changes');
    save.type = 'submit';
    form.append(save);
    const formStatus = el('p','','notice');
    formStatus.hidden = true;
    formStatus.setAttribute('role','status');
    form.append(formStatus);
    form.addEventListener('input', () => { dirty = true; });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (saving || uploadPending) return;
      const payload = Object.fromEntries(new FormData(form));
      if (row) { payload.id = row.id; payload.updated_at = row.updated_at; }
      if (kind !== 'wes') payload.published = form.elements.published.checked;
      if (kind === 'news') {
        delete payload['news-picture'];
        payload.image_id = imageId;
        const localTime = payload.published_at;
        payload.published_date = localTime ? localTime.slice(0,10) : (row?.published_date ? String(row.published_date).slice(0,10) : null);
        payload.published_at = localTime ? new Date(localTime + ':00+01:00').toISOString() : null;
      }
      saving = true;
      save.disabled = true;
      formStatus.hidden = false;
      formStatus.textContent = 'Saving…';
      try {
        const result = await request('/api/admin/manage?kind=' + kind,{method:'POST',body:JSON.stringify(payload)});
        dirty = false;
        const index = records.findIndex(item => item.id === result.record.id);
        if (index < 0) records.push(result.record); else records[index] = result.record;
        openEditor(result.record);
        message('Changes saved.');
      } catch (error) {
        formStatus.textContent = error.message;
        formStatus.classList.add('error');
      } finally { saving = false; save.disabled = false; }
    });
    editor.append(form);
  }
  async function load() {
    const currentLoad = ++loadId;
    message('Loading…');
    editor.replaceChildren(el('p','Choose a record to manage.'));
    selected = null; dirty = false; editorId++;
    const pagination = document.getElementById('wes-pagination');
    pagination.hidden = kind !== 'wes';
    document.getElementById('wes-previous').disabled = true;
    document.getElementById('wes-next').disabled = true;
    try {
      let url = '/api/admin/manage?kind=' + kind;
      if (kind === 'wes') url = '/api/admin/manage?kind=wes&' + new URLSearchParams({offset,search:search.value,status:document.getElementById('wes-status-filter').value});
      const body = await request(url);
      if (currentLoad !== loadId) return;
      records = body.records;
      renderList();
      if (kind === 'wes') {
        document.getElementById('wes-page').textContent = body.total ? (offset + 1) + '–' + (offset + records.length) + ' of ' + body.total : '0 requests';
        document.getElementById('wes-previous').disabled = offset === 0;
        document.getElementById('wes-next').disabled = offset + 50 >= body.total;
      }
      message('');
    } catch (error) { if (currentLoad === loadId) { records = []; renderList(); message(error.message,true); } }
  }
  document.querySelectorAll('#manager-tabs button').forEach(button => button.addEventListener('click', () => {
    if (!canLeave()) return;
    kind = button.dataset.kind; offset = 0; search.value = '';
    document.querySelectorAll('#manager-tabs button').forEach(tab => tab.setAttribute('aria-pressed',String(tab === button)));
    document.getElementById('manager-new').hidden = kind === 'wes';
    document.getElementById('wes-status-filter').hidden = kind !== 'wes';
    load();
  }));
  document.getElementById('manager-new').addEventListener('click', () => { if (canLeave()) { message(''); openEditor(); } });
  document.getElementById('manager-refresh').addEventListener('click', () => { if (canLeave()) load(); });
  search.addEventListener('input',renderList);
  document.getElementById('manager-find').addEventListener('click', () => {
    if (kind === 'wes' && canLeave()) { offset = 0; load(); }
    else if (kind !== 'wes') renderList();
  });
  search.addEventListener('keydown', event => {
    if (kind === 'wes' && event.key === 'Enter' && canLeave()) { offset = 0; load(); }
  });
  document.getElementById('wes-status-filter').addEventListener('change', () => { if (canLeave()) { offset = 0; load(); } });
  document.getElementById('wes-previous').addEventListener('click', () => { if (canLeave()) { offset = Math.max(0, offset - 50); load(); } });
  document.getElementById('wes-next').addEventListener('click', () => { if (canLeave()) { offset += 50; load(); } });
  window.addEventListener('beforeunload',event => { if (dirty || saving) { event.preventDefault(); event.returnValue = ''; } });
  load();
});
