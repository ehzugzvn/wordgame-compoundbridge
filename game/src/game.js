'use strict';
/* Compound Bridge — one word must finish the left compound and start
   the right one. 10 bridges, 3 planks each, hints cost points. */
const BRIDGES = window.BRIDGES;
const $ = id => document.getElementById(id);
let rngState = 987654321;
function rnd() { rngState = (rngState * 1103515245 + 12345) % 2147483648; return rngState / 2147483648; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

let deck = [], round = 0, score = 0, streak = 0, planks = 3, hints = 0, crossed = [], over = false, busy = false;

function hud() {
  $('round').textContent = Math.min(round + 1, 10);
  $('score').textContent = score;
  $('planks').textContent = '♥'.repeat(Math.max(0, planks)) + '♡'.repeat(Math.max(0, 3 - planks));
  $('streak').textContent = streak;
}
function showBridge() {
  const [left, , right] = deck[round];
  $('leftword').textContent = left.toUpperCase();
  $('rightword').textContent = right.toUpperCase();
  $('bridgeword').textContent = '? '.repeat(deck[round][1].length).trim();
  $('compounds').textContent = left + ' + ___   ·   ___ + ' + right;
  $('guess').value = ''; $('guess').focus();
  planks = 3; hints = 0; hud();
}
function reveal(bridge, note) {
  const [left, , right] = deck[round];
  $('bridgeword').textContent = bridge.toUpperCase();
  $('compounds').textContent = left + bridge + '  +  ' + bridge + right;
  $('feedback').textContent = note;
}
function next() {
  round++;
  if (round >= 10) return endGame();
  busy = false; showBridge();
  $('feedback').textContent = 'Next bridge. What word joins both shores?';
}
function cross() {
  if (over || busy) return;
  const guess = $('guess').value.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!guess) { $('feedback').textContent = 'Type a bridge word first.'; return; }
  const bridge = deck[round][1];
  if (guess === bridge) {
    busy = true; streak++;
    const pts = Math.max(40, 150 - hints * 30 - (3 - planks) * 25) + Math.min(streak - 1, 5) * 10;
    score += pts; crossed.push(deck[round].join('-'));
    const li = document.createElement('li');
    li.textContent = deck[round][0] + bridge + ' · ' + bridge + deck[round][2] + ' +' + pts;
    $('crossedlist').appendChild(li);
    reveal(bridge, '🌉 Crossed! +' + pts + ' points' + (streak > 1 ? ' — streak ×' + streak + '!' : '.'));
    $('deck').classList.remove('celebrate'); void $('deck').offsetWidth; $('deck').classList.add('celebrate');
    hud(); setTimeout(next, 1400);
  } else {
    planks--; streak = 0; hud();
    $('scene').classList.remove('shake'); void $('scene').offsetWidth; $('scene').classList.add('shake');
    if (planks <= 0) {
      busy = true;
      reveal(bridge, '💥 The bridge fell! It was "' + bridge + '": ' + deck[round][0] + bridge + ' + ' + bridge + deck[round][2] + '.');
      setTimeout(next, 2000);
    } else {
      $('feedback').textContent = '🪵 Crack! "' + guess + '" does not hold both shores. ' + planks + ' plank(s) left.';
      $('guess').select();
    }
  }
}
function hint() {
  if (over || busy) return;
  const bridge = deck[round][1];
  hints++;
  const shown = bridge.slice(0, Math.min(hints, bridge.length - 1));
  $('bridgeword').textContent = (shown + '?'.repeat(bridge.length - shown.length)).toUpperCase().split('').join(' ');
  $('feedback').textContent = '💡 Hint: it starts with "' + shown + '" and has ' + bridge.length + ' letters. (−30 if you cross)';
}
function giveUp() {
  if (over || busy) return;
  busy = true; streak = 0;
  reveal(deck[round][1], '🏳 It was "' + deck[round][1] + '": ' + deck[round][0] + deck[round][1] + ' + ' + deck[round][1] + deck[round][2] + '.');
  hud(); setTimeout(next, 2000);
}
function endGame() {
  over = true;
  const rank = score >= 1200 ? 'Master Bridgewright 👑' : score >= 900 ? 'Compound Architect 🌉'
    : score >= 600 ? 'Plank Walker' : score >= 300 ? 'River Crosser' : 'Still on the first shore';
  $('endtitle').textContent = 'Journey complete! ' + rank;
  $('endstats').textContent = 'Final score ' + score + ' · crossed ' + crossed.length + ' of 10 bridges.';
  $('end').hidden = false;
  $('feedback').textContent = 'Press CROSS AGAIN for ten new bridges.';
}
function start() {
  deck = shuffle(BRIDGES.slice()).slice(0, 10);
  round = 0; score = 0; streak = 0; crossed = []; over = false; busy = false;
  $('crossedlist').innerHTML = ''; $('end').hidden = true;
  showBridge();
  $('feedback').textContent = 'What word joins both shores?';
}
$('cross').onclick = cross;
$('hint').onclick = hint;
$('giveup').onclick = giveUp;
$('again').onclick = start;
$('guess').addEventListener('keydown', e => { if (e.key === 'Enter') cross(); });
start();
/* Demo state for screenshots: mid-journey with bridges already crossed. */
if (location.hash === '#demo') {
  deck[3] = ['sun', 'flower', 'pot'];
  round = 3; score = 460; streak = 3; planks = 2;
  for (const t of ['rainbow · bowtie +140', 'starfish · fishbowl +150', 'cupcake · cakewalk +130']) {
    const li = document.createElement('li'); li.textContent = t; $('crossedlist').appendChild(li);
  }
  crossed = ['a', 'b', 'c'];
  showBridge(); planks = 2; hud();
  $('guess').value = 'flower';
  $('feedback').textContent = 'sun + ___ · ___ + pot — one word, two lives.';
}
if (location.hash === '#end') {
  score = 1180; crossed = deck.slice(0, 9).map(d => d.join('-'));
  for (const d of deck.slice(0, 9)) {
    const li = document.createElement('li');
    li.textContent = d[0] + d[1] + ' · ' + d[1] + d[2];
    $('crossedlist').appendChild(li);
  }
  reveal(deck[9][1], '🌉 Crossed!');
  endGame();
}
