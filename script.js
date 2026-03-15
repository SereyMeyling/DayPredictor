const DAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
const FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const input    = document.getElementById('dayInput');
const btn      = document.getElementById('predictBtn');
const stepsEl  = document.getElementById('steps');
const resultEl = document.getElementById('result');
const resultDay= document.getElementById('resultDay');
const resultTr = document.getElementById('resultTrail');
const errorEl  = document.getElementById('error');
const tryAgain = document.getElementById('tryAgain');

const delay = ms => new Promise(r => setTimeout(r, ms));

function buildSteps(typed) {
  return [
    `<b>Thinking</b> — processing "${typed}"`,
    `<b>Asking Google</b> — "day after ${typed}"`,
    `<b>Scanning</b> the weekly calendar`,
    `<b>Done</b> — answer confirmed`,
  ];
}

async function predict() {
  const raw = input.value.trim();
  errorEl.textContent = '';
  const key = raw.toLowerCase().replace(/[^a-z]/g, '');
  const idx = DAYS.indexOf(key);

  if (!raw)  { errorEl.textContent = 'Please enter a day.'; return; }
  if (idx === -1) { errorEl.textContent = `"${raw}" is not a valid day. Try Monday, Tuesday…`; return; }

  btn.disabled = true;
  stepsEl.innerHTML = '';
  resultEl.style.display = 'none';
  resultEl.classList.remove('visible');
  tryAgain.classList.remove('visible');

  const typed = FULL[idx];
  const next  = FULL[(idx + 1) % 7];
  const labels = buildSteps(typed);
  const els = [];

  labels.forEach(label => {
    const d = document.createElement('div');
    d.className = 'step';
    d.innerHTML = `<div class="dot"></div><div class="step-text">${label}</div><div class="check">✓</div>`;
    stepsEl.appendChild(d);
    els.push(d);
  });

  for (let i = 0; i < els.length; i++) {
    await delay(i === 0 ? 60 : 750);
    els[i].classList.add('visible');
    if (i > 0) els[i - 1].classList.add('done');
  }

  await delay(650);
  els[els.length - 1].classList.add('done');

  await delay(250);
  resultDay.textContent = next;
  resultTr.textContent  = `${typed}  →  ${next}`;
  resultEl.style.display = 'block';
  requestAnimationFrame(() => requestAnimationFrame(() => resultEl.classList.add('visible')));
  tryAgain.classList.add('visible');
  btn.disabled = false;
}

function reset() {
  stepsEl.innerHTML = '';
  resultEl.classList.remove('visible');
  resultEl.style.display = 'none';
  tryAgain.classList.remove('visible');
  errorEl.textContent = '';
  input.value = '';
  input.focus();
}

btn.addEventListener('click', predict);
input.addEventListener('keydown', e => { if (e.key === 'Enter') predict(); });
tryAgain.addEventListener('click', reset);
