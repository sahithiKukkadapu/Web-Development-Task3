/* -----------------------------
   Quiz data and state
   ----------------------------- */
const quizData = [
  { q: "What is the capital of France?", opts: ["Paris", "London", "Berlin"], ans: 0 },
  { q: "Which tag loads JavaScript?", opts: ["<script>", "<js>", "<code>"], ans: 0 },
  { q: "CSS stands for?", opts: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"], ans: 0 }
];

let currentQ = 0;
let score = 0;

/* -----------------------------
   Render the current question
   ----------------------------- */
function renderQuiz() {
  const container = document.getElementById('interactive');
  const q = quizData[currentQ];

  container.innerHTML = `
    <h2>Quiz (${currentQ + 1}/${quizData.length})</h2>
    <p class="question">${escapeHtml(q.q)}</p>

    <div id="options">
      ${q.opts.map((opt, i) => `<button class="opt" data-i="${i}" type="button">${escapeHtml(opt)}</button>`).join('')}
    </div>

    <p id="feedback" aria-live="polite"></p>

    <div style="margin-top:12px;">
      <button id="nextBtn" type="button" disabled>Next</button>
    </div>
  `;

  // wire up option buttons
  container.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', onSelect));

  // next button
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.addEventListener('click', onNext);
}

/* -----------------------------
   Option select handler
   ----------------------------- */
function onSelect(e) {
  const idx = Number(e.currentTarget.dataset.i);
  const q = quizData[currentQ];
  const feedback = document.getElementById('feedback');

  // disable all options after selection
  document.querySelectorAll('.opt').forEach(b => {
    b.disabled = true;
    // visually mark the chosen button (optional)
    if (Number(b.dataset.i) === idx) {
      b.style.outline = '2px solid rgba(0, 123, 255, 0.15)';
    }
  });

  if (idx === q.ans) {
    score++;
    feedback.textContent = '✅ Correct!';
    feedback.style.color = 'green';
  } else {
    feedback.textContent = '❌ Wrong';
    feedback.style.color = 'red';
  }

  // enable next button
  document.getElementById('nextBtn').disabled = false;
}

/* -----------------------------
   Next button handler
   ----------------------------- */
function onNext() {
  currentQ++;
  if (currentQ < quizData.length) {
    renderQuiz();
  } else {
    showResult();
  }
}

/* -----------------------------
   Show final score & restart
   ----------------------------- */
function showResult() {
  const container = document.getElementById('interactive');
  container.innerHTML = `
    <h2>Quiz Complete</h2>
    <p>Your score: <strong>${score}/${quizData.length}</strong></p>
    <div style="margin-top:12px;">
      <button id="restart">Restart Quiz</button>
    </div>
  `;

  document.getElementById('restart').addEventListener('click', () => {
    currentQ = 0;
    score = 0;
    renderQuiz();
  });
}

/* -----------------------------
   Utility: simple HTML escape
   ----------------------------- */
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* -----------------------------
   Joke API fetch
   ----------------------------- */
async function fetchJoke() {
  const jokeEl = document.getElementById('joke');
  try {
    jokeEl.textContent = 'Loading...';
    const resp = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!resp.ok) throw new Error('Network error');
    const data = await resp.json();
    jokeEl.textContent = `${data.setup} — ${data.punchline}`;
  } catch (err) {
    jokeEl.textContent = 'Could not fetch joke. Try again later.';
    console.error(err);
  }
}

/* -----------------------------
   Initialize on DOM ready
   ----------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderQuiz();

  // Bind joke button
  const newJokeBtn = document.getElementById('newJoke');
  newJokeBtn.addEventListener('click', fetchJoke);
});
