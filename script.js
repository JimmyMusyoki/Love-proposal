const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const overlay = document.getElementById('overlay');
const audioPlayer = document.getElementById('audioPlayer');
const closeOverlay = document.getElementById('closeOverlay');
const heartsEl = document.getElementById('hearts');
const buttonsArea = document.getElementById('buttons');

const REACT_DISTANCE = 120;

// preload audio
audioPlayer.preload = 'auto';

// YES clicked
yesBtn.addEventListener('click', ()=>{
  overlay.classList.remove('hidden');
  playLoveMessage();
  burstHearts(15);
});

// Close overlay
closeOverlay.addEventListener('click', ()=>{
  overlay.classList.add('hidden');
  audioPlayer.pause(); audioPlayer.currentTime = 0;
  window.speechSynthesis.cancel();
});

// play audio
async function playLoveMessage(){
  try{
    await audioPlayer.play();
  }catch(err){
    speak("My love, I knew you'd say yes. I love you forever.");
  }
}

// fallback speech if audio fails
function speak(text){
  if('speechSynthesis' in window){
    const utter = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utter);
  }
}

// NO button runaway logic
function moveNoAway(cursorX, cursorY){
  const parentRect = buttonsArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const maxX = parentRect.width - btnRect.width - 10;
  const maxY = parentRect.height - btnRect.height - 10;

  let newLeft, newTop;
  for(let i=0;i<40;i++){
    newLeft = Math.random() * maxX;
    newTop = Math.random() * maxY;
    const btnCenterX = parentRect.left + newLeft + btnRect.width/2;
    const btnCenterY = parentRect.top + newTop + btnRect.height/2;
    if(Math.hypot(btnCenterX - cursorX, btnCenterY - cursorY) > REACT_DISTANCE) break;
  }
  noBtn.style.left = newLeft + 'px';
  noBtn.style.top = newTop + 'px';
}

document.addEventListener('mousemove', e=>{
  const btnRect = noBtn.getBoundingClientRect();
  const dist = Math.hypot(e.clientX - (btnRect.left+btnRect.width/2),
                          e.clientY - (btnRect.top+btnRect.height/2));
  if(dist < REACT_DISTANCE) moveNoAway(e.clientX, e.clientY);
});

// playful click fallback
noBtn.addEventListener('click', e=>{
  e.preventDefault();
  noBtn.textContent = 'Awww ❤️';
  setTimeout(()=> noBtn.textContent = 'NO', 1200);
});

// hearts
function makeHeart(){
  const el = document.createElement('div');
  el.className = 'heart';
  el.textContent = '❤';
  el.style.left = Math.random()*100 + '%';
  el.style.bottom = '-20px';
  el.style.fontSize = (12 + Math.random()*28) + 'px';
  el.style.animationDuration = (6 + Math.random()*6) + 's';
  heartsEl.appendChild(el);
  setTimeout(()=> el.remove(), 12000);
}
setInterval(()=>{ if(heartsEl.children.length<12) makeHeart(); }, 600);

function burstHearts(n){ for(let i=0;i<n;i++) setTimeout(makeHeart, i*50); }
