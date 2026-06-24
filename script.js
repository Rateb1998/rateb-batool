const lovePhrases = [

  'يا بتول، اسمك ع لساني قبل ما أنام وبعد ما بصحى — راتب 🌹',

  'إذا سألوني عن السعادة بقلهم: اسمها بتول، وقلبي إلها — راتب 💕',

  'أنتِ القصيدة يلي راتب بيكتبها كل يوم بعشق يا بتول ✨',

  'يا بتول، الدنيا بتضيق من غيرك، وبتهون لما تكوني مع راتب 🌙',

  'من أول نظرة، راتب عرف إنو روحو رح تضل لبتول للأبد 💓',

  'يا بتول، قلب راتب ما عاد بيعرف غير اسمك وضحكتك ونبضك 🥰',

  'بحبّك يا بتول، بحبّ تخلي راتب يضحك من گلبو ويبكي من الفرح 🌸',

  'غرام راتب لبتول مو حب عادي — هاد كلو حياة ونفس وهوى 🔥',

  'إذا قالولي راتب: اختار بين الدنيا وبتول — ما بفكّر ولا ثانية 💎',

  'يا بتول، راتب وعدك: مهما بعدت المسافات، حبي إلك بيزيد مو بينقص ❤️',

  'أنتِ حلم راتب يلي صار حقيقة، يا أحلى بتول بالدنيا 🌺',

  'يا بتول، كل ثانية معك عند راتب أغلى من كل سنة من دونك — للأبد 💗',

];



const heartEmojis = ['💕', '💖', '💗', '❤️', '🌹', '✨', '♥', '💘'];



const steps = {

  1: document.getElementById('step-1'),

  2: document.getElementById('step-2'),

  3: document.getElementById('step-3'),

  4: document.getElementById('step-4'),

};



function applyTheme(stepNum) {
  document.body.dataset.step = String(stepNum);
}

function goToStep(stepNum) {
  Object.values(steps).forEach((el) => el.classList.remove('active'));
  steps[stepNum].classList.add('active');
  applyTheme(stepNum);
  heartBurst(8);
}

applyTheme(1);



function showPhrases() {

  const container = document.getElementById('phrases-container');

  const nextBtn = document.getElementById('next-to-letter');

  container.innerHTML = '';



  lovePhrases.forEach((phrase, i) => {

    setTimeout(() => {

      const el = document.createElement('div');

      el.className = 'phrase';

      el.textContent = phrase;

      container.appendChild(el);

      spawnMiniHeart();



      if (i === lovePhrases.length - 1) {

        setTimeout(() => {

          nextBtn.hidden = false;

        }, 600);

      }

    }, i * 700);

  });

}



document.getElementById('guess-btn').addEventListener('click', () => {

  goToStep(2);

  showPhrases();

  heartBurst(12);

});



document.getElementById('next-to-letter').addEventListener('click', () => {

  goToStep(3);

});



document.getElementById('next-to-final').addEventListener('click', () => {

  goToStep(4);

});



const noBtn = document.getElementById('no-btn');

const yesBtn = document.getElementById('yes-btn');



noBtn.addEventListener('mouseenter', moveNoButton);

noBtn.addEventListener('click', (e) => {

  e.preventDefault();

  moveNoButton();

});



function moveNoButton() {

  const group = noBtn.parentElement;

  const maxX = group.offsetWidth - noBtn.offsetWidth - 20;

  const maxY = 80;

  const x = Math.random() * Math.max(maxX, 50);

  const y = Math.random() * maxY - 40;

  noBtn.style.position = 'absolute';

  noBtn.style.left = `${x}px`;

  noBtn.style.top = `${y}px`;

}



const kissEmojis = ['💋', '😘', '💕', '💗', '❤️'];

function spawnFlyingKisses(fromEl, count = 6) {
  if (!fromEl) return;
  const rect = fromEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height * 0.45;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const kiss = document.createElement('div');
      kiss.className = 'flying-kiss';
      kiss.textContent = kissEmojis[Math.floor(Math.random() * kissEmojis.length)];
      kiss.style.left = `${originX + (Math.random() - 0.5) * 20}px`;
      kiss.style.top = `${originY + (Math.random() - 0.5) * 12}px`;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const dist = 70 + Math.random() * 110;
      kiss.style.setProperty('--kx', `${Math.cos(angle) * dist}px`);
      kiss.style.setProperty('--ky', `${Math.sin(angle) * dist}px`);
      kiss.style.fontSize = `${0.75 + Math.random() * 0.9}rem`;
      kiss.style.animationDuration = `${1.2 + Math.random() * 0.7}s`;
      document.body.appendChild(kiss);
      setTimeout(() => kiss.remove(), 2000);
    }, i * 100);
  }
}

function startKissStream(fromEl, duration = 1200) {
  if (!fromEl) return null;
  spawnFlyingKisses(fromEl, 4);
  const interval = setInterval(() => spawnFlyingKisses(fromEl, 2), 220);
  setTimeout(() => clearInterval(interval), duration);
  return interval;
}

function startDualKissStream(boyEl, girlEl, duration = 4000) {
  const centerX = () => {
    const b = boyEl.getBoundingClientRect();
    const g = girlEl.getBoundingClientRect();
    return {
      x: (b.left + b.right + g.left + g.right) / 4,
      y: (b.top + g.top) / 2 + 30,
    };
  };

  function spawnFromCenter() {
    const { x, y } = centerX();
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const kiss = document.createElement('div');
        kiss.className = 'flying-kiss';
        kiss.textContent = kissEmojis[Math.floor(Math.random() * kissEmojis.length)];
        kiss.style.left = `${x + (Math.random() - 0.5) * 30}px`;
        kiss.style.top = `${y}px`;
        const angle = (Math.random() - 0.5) * Math.PI * 1.4 - Math.PI / 2;
        const dist = 80 + Math.random() * 130;
        kiss.style.setProperty('--kx', `${Math.cos(angle) * dist}px`);
        kiss.style.setProperty('--ky', `${Math.sin(angle) * dist - 30}px`);
        kiss.style.fontSize = `${0.8 + Math.random() * 1}rem`;
        document.body.appendChild(kiss);
        setTimeout(() => kiss.remove(), 2000);
      }, i * 80);
    }
  }

  spawnFromCenter();
  spawnFlyingKisses(boyEl, 3);
  spawnFlyingKisses(girlEl, 3);
  const interval = setInterval(() => {
    spawnFromCenter();
    spawnFlyingKisses(boyEl, 1);
    spawnFlyingKisses(girlEl, 1);
  }, 280);
  setTimeout(() => clearInterval(interval), duration);
  return interval;
}

yesBtn.addEventListener('click', () => {
  document.getElementById('celebration').hidden = false;
  document.querySelector('.btn-group').style.display = 'none';

  const couple = document.getElementById('couple-scene');
  const finalCard = document.querySelector('#step-4 .card');
  const boyFace = () => document.querySelector('.chibi-boy .chibi-face');
  const girlFace = () => document.querySelector('.chibi-girl .chibi-face');

  couple.hidden = false;
  finalCard.classList.add('celebration-glow');

  requestAnimationFrame(() => {
    setTimeout(() => couple.classList.add('hugging'), 150);

    setTimeout(() => {
      couple.classList.add('boy-kisses');
      startKissStream(boyFace(), 1300);
    }, 1600);

    setTimeout(() => {
      couple.classList.remove('boy-kisses');
      couple.classList.add('girl-kisses');
      startKissStream(girlFace(), 1300);
    }, 3000);

    setTimeout(() => {
      couple.classList.remove('girl-kisses');
      couple.classList.add('lip-kiss');
      startDualKissStream(boyFace(), girlFace(), 6000);
    }, 4400);
  });

  spawnHearts(30);
  heartBurst(20);
});



function spawnHearts(count) {

  for (let i = 0; i < count; i++) {

    setTimeout(() => {

      const heart = document.createElement('div');

      heart.className = 'flying-heart';

      heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

      heart.style.left = `${Math.random() * 90 + 5}%`;

      heart.style.top = `${Math.random() * 60 + 20}%`;

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 2500);

    }, i * 100);

  }

}



function spawnMiniHeart() {

  const heart = document.createElement('div');

  heart.className = 'flying-heart';

  heart.textContent = '💕';

  heart.style.left = `${Math.random() * 80 + 10}%`;

  heart.style.top = `${Math.random() * 40 + 30}%`;

  heart.style.fontSize = '0.9rem';

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 2500);

}



function heartBurst(count) {

  const cx = window.innerWidth / 2;

  const cy = window.innerHeight / 2;



  for (let i = 0; i < count; i++) {

    const el = document.createElement('div');

    el.className = 'burst-heart';

    el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    el.style.left = `${cx}px`;

    el.style.top = `${cy}px`;

    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;

    const dist = 80 + Math.random() * 120;

    el.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);

    el.style.setProperty('--by', `${Math.sin(angle) * dist}px`);

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 1000);

  }

}



function initFloatingHearts() {

  const container = document.getElementById('floating-hearts');

  const symbols = ['♥', '💕', '💖', '💗', '❤️'];



  function createHeart() {

    const heart = document.createElement('span');

    heart.className = 'float-heart';

    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = `${Math.random() * 100}%`;

    heart.style.fontSize = `${0.8 + Math.random() * 1.4}rem`;

    heart.style.setProperty('--drift', `${(Math.random() - 0.5) * 80}px`);

    const duration = 8 + Math.random() * 10;

    heart.style.animationDuration = `${duration}s`;

    container.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);

  }



  for (let i = 0; i < 6; i++) {

    setTimeout(createHeart, i * 800);

  }

  setInterval(createHeart, 2200);

}



function initSparkles() {

  const container = document.getElementById('sparkles');



  for (let i = 0; i < 20; i++) {

    const sparkle = document.createElement('div');

    sparkle.className = 'sparkle';

    sparkle.style.left = `${Math.random() * 100}%`;

    sparkle.style.top = `${Math.random() * 100}%`;

    sparkle.style.animationDuration = `${2 + Math.random() * 3}s`;

    sparkle.style.animationDelay = `${Math.random() * 4}s`;

    container.appendChild(sparkle);

  }

}



initFloatingHearts();

initSparkles();

