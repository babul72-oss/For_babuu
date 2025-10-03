document.addEventListener('DOMContentLoaded', () => {
  const proposeBtn = document.getElementById('proposeBtn');
  const noBtn = document.getElementById('noBtn');
  const modal = document.getElementById('modal');
  const heartContainer = document.getElementById('heartContainer');
  const yes = document.getElementById('yes');
  const maybe = document.getElementById('maybe');
  const audio = document.getElementById('romantic');

  proposeBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    if(audio) { audio.currentTime = 0; audio.play().catch(()=>{}); }
  });

  noBtn.addEventListener('click', () => {
    const rX = Math.random()*200 - 100;
    const rY = Math.random()*60 - 30;
    noBtn.style.transform = `translate(${rX}px, ${rY}px)`;
  });

  yes.addEventListener('click', () => {
    modal.querySelector('h2').textContent = "Yay! 💖 Thank you!";
    modal.querySelector('p').textContent = "Main bahut khush hoon 😊";
  });
  maybe.addEventListener('click', () => {
    modal.querySelector('h2').textContent = "ab btana kesa laga mera web😎";
    modal.querySelector('p').textContent = "apka pyara sa bachha aryan😃";
  });

  setInterval(()=> { createHeart(); }, 800);

  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    const size = 14 + Math.random() * 30;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 80}%`;
    heart.style.bottom = '-40px';
    heart.style.opacity = (0.6 + Math.random()*0.4);
    heart.style.transform = `rotate(-45deg) scale(${0.7 + Math.random()*0.8})`;
    heartContainer.appendChild(heart);
    setTimeout(()=> heart.remove(), 8000);
  }
});