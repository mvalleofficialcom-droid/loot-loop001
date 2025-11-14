// ===== Slider Logic =====
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
document.getElementById('next').addEventListener('click', () => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
});
document.getElementById('prev').addEventListener('click', () => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
});

// ===== Game Logic =====
const game = document.getElementById('game');
let player = { name: 'Guest', points: 0 };
let leaderboard = [];

function enterStore(store) {
    alert(`Welcome to the ${store} Store! Complete a task to earn points.`);
    player.points += Math.floor(Math.random() * 10) + 1; // simple task reward
    document.getElementById('points').innerText = `Points: ${player.points}`;
    updateLeaderboard();
    if (store === 'Bank') {
        document.body.style.backgroundColor = '#e6e6fa'; // bank theme
    } else {
        document.body.style.backgroundColor = '#f5f5f5';
    }
}

function updateLeaderboard() {
    leaderboard.push({ name: player.name, points: player.points });
    leaderboard.sort((a,b) => b.points - a.points);
    const list = document.getElementById('leaderboard');
    list.innerHTML = '';
    leaderboard.slice(0,5).forEach(p => {
        const li = document.createElement('li');
        li.innerText = `${p.name}: ${p.points} pts`;
        list.appendChild(li);
    });
}

// Start game after last slide
slides[slides.length - 1].addEventListener('transitionend', () => {
    slides.forEach(s => s.classList.add('hidden'));
    game.classList.remove('hidden');
});

