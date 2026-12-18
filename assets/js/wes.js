document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('wes-form');
  const result = document.getElementById('wes-result');
  const submit = document.getElementById('wes-submit');
  document.getElementById('graduation_year').max = new Date().getFullYear() + 1;
  // Reuse the submission key when a network retry follows a completed write.
  let submissionId = crypto.randomUUID();
  let lastPayload = '';
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const body = Object.fromEntries(new FormData(form));
    body.consent = form.elements.consent.checked;
    body.graduation_year = Number(body.graduation_year);
    const payload = JSON.stringify(body);
    if (lastPayload && payload !== lastPayload) submissionId = crypto.randomUUID();
    lastPayload = payload;
    body.submission_id = submissionId;
    submit.disabled = true;
    submit.textContent = 'Submitting…';
    result.hidden = false;
    result.textContent = 'Saving your request…';
    result.classList.remove('error');
    try {
      const response = await fetch('/api/site?kind=wes', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
      const data = await response.json();
      if (!response.ok || !data.reference) throw Error(data.error || 'Could not save your request.');
      result.textContent = 'Your verification request has been received. Keep this reference: ' + data.reference + '. The Registrar will contact you at the email you provided.';
      form.hidden = true;
      result.scrollIntoView({block:'center'});
    } catch (error) {
      result.textContent = error.message;
      result.classList.add('error');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Submit verification request';
    }
  });
});
