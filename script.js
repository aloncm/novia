const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainContainer = document.getElementById('mainContainer');
const successContainer = document.getElementById('successContainer');

// "No" button evasion logic
function moveNoButton() {
  const containerRect = document.body.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const buffer = 50; // Increased padding from edge

  // Calculate maximum available space
  const maxX = containerRect.width - btnRect.width - buffer;
  const maxY = containerRect.height - btnRect.height - buffer;

  // Calculate a new position ensuring it's different enough from current
  let newX, newY;
  do {
    newX = Math.random() * maxX;
    newY = Math.random() * maxY;
  } while (
    Math.abs(newX - btnRect.left) < 100 &&
    Math.abs(newY - btnRect.top) < 100
  );

  // Ensure we don't put it off screen (clamping)
  newX = Math.max(buffer, Math.min(newX, maxX));
  newY = Math.max(buffer, Math.min(newY, maxY));

  noBtn.classList.add('moving');
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

// Event listeners for "No" button
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNoButton();
});

// "Yes" button success logic
yesBtn.addEventListener('click', () => {
  // Hide the main card
  mainContainer.style.transition = 'all 0.5s ease';
  mainContainer.style.opacity = '0';
  mainContainer.style.transform = 'scale(0.8)';

  // Hide the No button if it's floating around
  noBtn.style.display = 'none';

  setTimeout(() => {
    mainContainer.style.display = 'none';

    // Show success message with new animation class
    successContainer.classList.remove('hidden');
    successContainer.classList.add('show');

    // Trigger confetti
    celebrate();
  }, 500);
});

function celebrate() {
  const duration = 5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // Confetti from left and right
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ['#ff4757', '#ff6b81', '#ffffff', '#ffeaa7']
    }));
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ['#ff4757', '#ff6b81', '#ffffff', '#ffeaa7']
    }));
  }, 250);

  // Big heart explosion at start
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff4757', '#e84118']
  });
}
