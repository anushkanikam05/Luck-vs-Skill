/* ================================================
   JUDGE ME – AI JURY  |  script.js
================================================ */

'use strict';

// ── Case ID Generator ──────────────────────────
function genCaseId() {
  const prefix = ['TRL','JDG','CRT','ARB','VRD'][Math.floor(Math.random() * 5)];
  const num = Math.floor(1000 + Math.random() * 8999);
  const year = new Date().getFullYear();
  return `${prefix}-${num}-${year}`;
}

// ── Particles ─────────────────────────────────
function spawnParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--dur', (6 + Math.random() * 10) + 's');
    p.style.setProperty('--delay', (Math.random() * 10) + 's');
    p.style.opacity = 0;
    container.appendChild(p);
  }
}
spawnParticles();

// ── Character Counter ─────────────────────────
const dilemmaInput = document.getElementById('dilemmaInput');
dilemmaInput.addEventListener('input', () => {
  document.getElementById('charCount').textContent = dilemmaInput.value.length;
});

// ── Judge Response Banks ──────────────────────
const LOGIC_RESPONSES = [
  { stance: 'GUILTY', pct: 78, text: "Upon careful analysis, the evidence strongly indicates a breach of rational conduct. The chain of causality is clear: actions were taken without sufficient forethought, and the consequences were reasonably foreseeable. A logical framework demands accountability where premeditated outcomes are ignored. The rational course would have been to evaluate all variables before proceeding." },
  { stance: 'INNOCENT', pct: 14, text: "The logical assessment of the facts reveals no breach of reasonable conduct. The available information at the time of the decision was incomplete, and the course taken was the most efficient path given the constraints. Blame cannot be assigned where mitigating factors remove agency. The ratio of benefit to cost favored this outcome by any objective calculus." },
  { stance: 'NEUTRAL', pct: 50, text: "The logical record is inconclusive. Both courses of action carry defensible rationale — one prioritizing short-term stability, the other long-term gain. Without complete data on the variables involved, this court cannot render a binary verdict on pure logic alone. The matter requires additional context before a rational determination can be made." },
  { stance: 'GUILTY', pct: 65, text: "Reason does not permit the subject to claim ignorance here. The consequences were foreseeable through basic deductive analysis. Any deliberate actor who proceeds despite recognizable risk bears rational culpability. The logical verdict is clear: the burden of better judgment rested with the individual, and it was not exercised." },
  { stance: 'INNOCENT', pct: 22, text: "Logic demands we examine intent before we assign fault. The decision tree available at the time yielded a defensible choice given the known information. Had alternate data been available, the outcome would have differed — this is not negligence, but incomplete information. The logical framework exonerates on grounds of bounded rationality." },
  { stance: 'NEUTRAL', pct: 44, text: "An honest application of reason yields ambiguity here. There are valid arguments on both sides of the ledger. The variables are too entangled for a clean logical verdict. This court notes the complexity and reserves full judgment — what appears black-and-white is, on closer inspection, a deep shade of gray." },
];

const EMOTION_RESPONSES = [
  { stance: 'GUILTY', pct: 82, text: "The heart of this matter is one of hurt — genuine, deep, and lasting. Another soul was wounded here, and no amount of rationale can erase the sting of that pain. Emotional intelligence requires us to feel the weight of our choices on those around us. The empathetic reading of this case finds a failure to honor the emotional bond at stake." },
  { stance: 'INNOCENT', pct: 18, text: "How can we condemn someone who was themselves suffering? The emotional reality here is one of overwhelm — a person pushed past their limits, doing the only thing they felt they could. We must extend compassion to the wounded soul behind this decision. The heart recognizes pain, and pain deserves mercy, not judgment." },
  { stance: 'NEUTRAL', pct: 55, text: "Emotions cut both ways in this case. There is real pain on both sides of this story — and pain doesn't make anyone wrong or right. The emotional truth is messy, layered, and deeply human. This court feels for everyone involved and asks the parties to honor their own vulnerability before passing judgment on another." },
  { stance: 'GUILTY', pct: 71, text: "This is a case where the heart was silenced when it should have spoken loudest. The bond between the people involved carries weight — emotional weight that was disregarded. True empathy would have found another way. The emotional verdict is one of regret: a failure of love, of care, of presence when presence mattered most." },
  { stance: 'INNOCENT', pct: 30, text: "We cannot hold this person to an impossible emotional standard. They gave what they had — and what they had was limited by circumstance and history. Sometimes people make choices from a place of survival, not selfishness. The compassionate eye sees a wounded person acting from their wound. That is not guilt. That is humanity." },
  { stance: 'NEUTRAL', pct: 60, text: "There is no clean emotional resolution here. Both grief and relief are valid. Sometimes the most emotionally honest thing we can say is: this is complicated, and that's okay. This court recognizes the full, contradictory spectrum of human feeling and refuses to reduce this situation to a verdict the heart cannot cleanly deliver." },
];

const SOCIETY_RESPONSES = [
  { stance: 'GUILTY', pct: 74, text: "Society holds certain behavioral contracts sacred — and this case represents a clear deviation from communal norms. The broader social fabric demands that individuals uphold their responsibilities, particularly when those responsibilities affect others in the collective. By the standard of public expectation and cultural precedent, this conduct falls outside acceptable boundaries." },
  { stance: 'INNOCENT', pct: 20, text: "The social lens, when properly focused, reveals context that exonerates. Cultural norms are not monolithic — they evolve, and what one era condemns another vindicates. The subject's actions align with an emerging set of social values that prioritize personal boundaries and individual well-being. The court of public opinion, correctly understood, is more nuanced than it first appears." },
  { stance: 'NEUTRAL', pct: 50, text: "Society itself is divided on cases like this. Cultural context varies widely — what one community endorses, another condemns. This court observes the absence of universal consensus and cannot apply a singular social standard. Public opinion is fractured, the ethical norms are contested, and the verdict of civilization remains open." },
  { stance: 'GUILTY', pct: 68, text: "The social compact has been strained. Communities function on trust, reciprocity, and shared standards of behavior — all of which were compromised here. The ethical framework that sustains relationships and social bonds was not honored. When individuals breach this contract without repair, the community feels it. The social verdict is a qualified censure." },
  { stance: 'INNOCENT', pct: 35, text: "The societal standard being applied here is itself worth questioning. Are we invoking the norms of a fair and humane society — or merely the habits of a culture that has not always served its members well? On reflection, this court believes the subject's choice reflects a progressive adaptation to healthier social values, not a violation of them." },
  { stance: 'NEUTRAL', pct: 58, text: "From a cultural standpoint, this case captures a genuine social tension — a collision between old obligations and new values. Neither side is wholly wrong by the standards of their respective frameworks. The ethical terrain is shifting beneath our feet. The societal verdict is: this is a generational conflict without easy resolution." },
];

const VERDICT_SUMMARIES = {
  APPROVED: [
    "After full deliberation, this court finds that the subject acted within reasonable bounds. While the decision was not without consequence, the weight of evidence and empathy supports the conclusion that a reasonable person, under similar circumstances, might have acted similarly. This court advises reflection — but not guilt.",
    "The jury is largely aligned: the subject's conduct, while imperfect, does not constitute a grave moral or social failure. The court acknowledges the complexity of the situation and the genuine intentions behind the actions. Verdict: proceed with your head held high, but learn what you can.",
  ],
  REJECTED: [
    "The court has deliberated and reached a firm conclusion: the actions at the heart of this case caused genuine harm and fell below the standard expected of a reasonable, empathetic member of society. This verdict is not rendered with malice, but with the sober weight of accountability. Reparative action is strongly advised.",
    "The evidence is too strong for this court to look away. Logic, empathy, and societal standards converge on the same conclusion: something went wrong here, and acknowledgment is the first step toward repair. The verdict is delivered not as condemnation, but as a call to growth.",
  ],
  CONTROVERSIAL: [
    "The jury cannot agree. Logic and emotion point in different directions. Society offers no clear consensus. This is a case defined by genuine moral complexity — the kind that reminds us that right and wrong are not always separate rooms. The court delivers no clean verdict, only this: sit with the discomfort. It means you're thinking.",
    "This is precisely the kind of case that keeps philosophers employed and courtrooms busy. The judges are split, the norms are contested, and the emotional truth is layered. There is no simple answer — and anyone who tells you there is, isn't taking the full measure of the situation. This verdict is: it depends, and that's honest.",
  ],
};

// ── Typing Effect ──────────────────────────────
function typeText(elementId, text, speed = 28) {
  return new Promise(resolve => {
    const el = document.getElementById(elementId);
    const speechText = el.querySelector('.speech-text');
    const cursor = el.querySelector('.cursor');
    speechText.textContent = '';
    cursor.classList.remove('done');
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        speechText.textContent += text[i];
        i++;
      } else {
        clearInterval(timer);
        cursor.classList.add('done');
        resolve();
      }
    }, speed);
  });
}

// ── Trial State ────────────────────────────────
let currentCaseId = '';

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function startTrial() {
  const text = dilemmaInput.value.trim();
  if (!text) {
    showToast('⚖ Please state your case first.');
    return;
  }

  // Generate case ID
  currentCaseId = genCaseId();
  document.getElementById('caseId').textContent = currentCaseId;
  document.getElementById('bannerCase').textContent = 'Case #' + currentCaseId;

  // Start ambient music
  tryPlayMusic();

  // Hide input, show trial
  document.getElementById('inputSection').classList.add('hidden');
  const trial = document.getElementById('trialSection');
  trial.classList.remove('hidden');
  trial.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Display dilemma
  document.getElementById('dilemmaDisplay').textContent = text;

  // Reset judge cards
  resetJudgeCards();

  // Pick responses
  const logicR   = pick(LOGIC_RESPONSES);
  const emotionR  = pick(EMOTION_RESPONSES);
  const societyR  = pick(SOCIETY_RESPONSES);

  // Animate judges sequentially
  await delay(400);
  await revealJudge('judgeLogic', 'stanceLogic', 'speechLogic', 'scoreLogic', '.fill-logic', logicR);

  await delay(500);
  await revealJudge('judgeEmotion', 'stanceEmotion', 'speechEmotion', 'scoreEmotion', '.fill-emotion', emotionR);

  await delay(500);
  await revealJudge('judgeSociety', 'stanceSociety', 'speechSociety', 'scoreSociety', '.fill-society', societyR);

  // Disagreement meter
  await delay(600);
  showMeter(logicR, emotionR, societyR);

  // Deliberation
  await delay(700);
  const delib = document.getElementById('deliberation');
  delib.classList.remove('hidden');
  await delay(2800);
  delib.classList.add('hidden');

  // Render verdict
  renderVerdict(logicR, emotionR, societyR);
}

async function revealJudge(cardId, stanceId, speechId, scoreId, fillSelector, resp) {
  const card = document.getElementById(cardId);
  card.classList.add('animate-in');

  await delay(500);

  // Stance
  const stanceEl = document.getElementById(stanceId);
  stanceEl.textContent = resp.stance;
  stanceEl.className = 'judge-stance stance-' + resp.stance.toLowerCase();
  if (resp.stance === 'INNOCENT') stanceEl.classList.add('stance-innocent');
  else if (resp.stance === 'NEUTRAL') stanceEl.classList.add('stance-neutral');
  else stanceEl.classList.add('stance-guilty');

  // Type speech
  await typeText(speechId, resp.text, 22);

  // Score bar
  const scoreContainer = document.getElementById(scoreId);
  scoreContainer.classList.remove('hidden');
  await delay(200);
  const fill = card.querySelector(fillSelector);
  if (fill) fill.style.width = resp.pct + '%';
}

function showMeter(l, e, s) {
  const stances = [l.stance, e.stance, s.stance];
  const unique = new Set(stances).size;
  const disagreementPct = unique === 1 ? 8 : unique === 2 ? 52 : 88;

  document.getElementById('meterSection').classList.remove('hidden');
  setTimeout(() => {
    document.getElementById('meterFill').style.width = disagreementPct + '%';
    document.getElementById('meterNeedle').style.left = disagreementPct + '%';
  }, 200);
}

function renderVerdict(l, e, s) {
  const section = document.getElementById('verdictSection');
  section.classList.remove('hidden');

  // Determine verdict
  const stances = [l.stance, e.stance, s.stance];
  const guiltyCount = stances.filter(x => x === 'GUILTY').length;
  const innocentCount = stances.filter(x => x === 'INNOCENT').length;

  let verdict;
  if (guiltyCount >= 2)    verdict = 'REJECTED';
  else if (innocentCount >= 2) verdict = 'APPROVED';
  else                     verdict = 'CONTROVERSIAL';

  // Gavel animation
  const gavel = document.getElementById('verdictGavel');
  setTimeout(() => {
    gavel.classList.add('slam');
    tryPlayGavel();
    triggerScreenShake();
  }, 200);

  // Badge
  setTimeout(() => {
    const badge = document.getElementById('verdictBadge');
    badge.className = 'verdict-badge badge-' + verdict.toLowerCase();
    document.getElementById('verdictLabel').textContent = verdict;

    // Summary
    document.getElementById('verdictSummary').textContent = pick(VERDICT_SUMMARIES[verdict]);

    // Breakdown
    document.getElementById('breakL').textContent = `🧠 LOGOS: ${l.stance}`;
    document.getElementById('breakE').textContent = `❤ PATHOS: ${e.stance}`;
    document.getElementById('breakS').textContent = `🌐 ETHOS: ${s.stance}`;

    section.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 700);
}

// ── Screen Shake ───────────────────────────────
function triggerScreenShake() {
  document.body.style.animation = 'none';
  document.body.offsetHeight; // reflow
  document.body.style.animation = 'shake 0.5s ease';

  if (!document.getElementById('shakeStyle')) {
    const style = document.createElement('style');
    style.id = 'shakeStyle';
    style.textContent = `@keyframes shake {
      0%,100% { transform: translateX(0); }
      15%      { transform: translateX(-5px); }
      30%      { transform: translateX(5px); }
      45%      { transform: translateX(-4px); }
      60%      { transform: translateX(4px); }
      75%      { transform: translateX(-2px); }
      90%      { transform: translateX(2px); }
    }`;
    document.head.appendChild(style);
  }
}

// ── Reset ──────────────────────────────────────
function resetTrial() {
  // Hide trial, show input
  document.getElementById('trialSection').classList.add('hidden');
  document.getElementById('inputSection').classList.remove('hidden');

  // Reset fields
  dilemmaInput.value = '';
  document.getElementById('charCount').textContent = '0';

  // Reset meter, deliberation, verdict
  document.getElementById('meterSection').classList.add('hidden');
  document.getElementById('deliberation').classList.add('hidden');
  document.getElementById('verdictSection').classList.add('hidden');

  document.getElementById('meterFill').style.width = '0';
  document.getElementById('meterNeedle').style.left = '0';

  // New case ID
  currentCaseId = genCaseId();
  document.getElementById('caseId').textContent = currentCaseId;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  stopMusic();
}

function resetJudgeCards() {
  const cards = document.querySelectorAll('.judge-card');
  cards.forEach(card => {
    card.classList.remove('animate-in');
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
  });

  ['stanceLogic', 'stanceEmotion', 'stanceSociety'].forEach(id => {
    const el = document.getElementById(id);
    el.textContent = '—';
    el.className = 'judge-stance';
  });

  ['speechLogic', 'speechEmotion', 'speechSociety'].forEach(id => {
    const el = document.getElementById(id);
    el.querySelector('.speech-text').textContent = '';
    el.querySelector('.cursor').classList.remove('done');
  });

  ['scoreLogic', 'scoreEmotion', 'scoreSociety'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });

  document.querySelectorAll('.score-fill').forEach(f => f.style.width = '0');

  const gavel = document.getElementById('verdictGavel');
  gavel.classList.remove('slam');
  gavel.style.opacity = 0;

  const badge = document.getElementById('verdictBadge');
  badge.className = 'verdict-badge';
  badge.style.opacity = 0;
  badge.style.transform = 'scale(0.5)';

  document.getElementById('verdictSummary').textContent = '';
}

// ── Share Verdict ──────────────────────────────
function shareVerdict() {
  const label = document.getElementById('verdictLabel').textContent;
  const caseId = currentCaseId;
  const text = `⚖ AI JURY VERDICT — Case #${caseId}\nRuling: ${label}\nJudged at judgeme.ai`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('📋 Verdict copied to clipboard!');
    }).catch(() => {
      showToast('Could not copy — try manually.');
    });
  } else {
    showToast('📋 Share: ' + text);
  }
}

// ── Toast ──────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

// ── Audio Helpers ──────────────────────────────
function tryPlayMusic() {
  const music = document.getElementById('bgMusic');
  if (!music) return;
  music.volume = 0.18;
  music.play().catch(() => {});
}
function stopMusic() {
  const music = document.getElementById('bgMusic');
  if (music) { music.pause(); music.currentTime = 0; }
}
function tryPlayGavel() {
  const g = document.getElementById('gavelSound');
  if (!g) return;
  g.volume = 0.6;
  g.play().catch(() => {});
}

// ── Utility ────────────────────────────────────
function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ── Init ───────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const caseId = genCaseId();
  document.getElementById('caseId').textContent = caseId;
});
