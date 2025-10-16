// script.js
const canvas = document.getElementById('background-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particlesArray;
    class Particle {
        constructor(x, y, dX, dY, size, color) { this.x = x; this.y = y; this.directionX = dX; this.directionY = dY; this.size = size; this.color = color; }
        draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false); ctx.fillStyle = this.color; ctx.fill(); }
        update() { if (this.x > canvas.width || this.x < 0) { this.directionX = -this.directionX; } if (this.y > canvas.height || this.y < 0) { this.directionY = -this.directionY; } this.x += this.directionX; this.y += this.directionY; this.draw(); }
    }
    function init() { particlesArray = []; let numParticles = (canvas.height * canvas.width) / 9000; for (let i = 0; i < numParticles; i++) { let size = (Math.random() * 2) + 0.5; let x = Math.random() * (innerWidth - size * 2) + size * 2; let y = Math.random() * (innerHeight - size * 2) + size * 2; let dX = (Math.random() * 0.4) - 0.2; let dY = (Math.random() * 0.4) - 0.2; let color = `rgba(215, 186, 255, ${Math.random() * 0.5 + 0.1})`; particlesArray.push(new Particle(x, y, dX, dY, size, color)); } }
    function animate() { requestAnimationFrame(animate); ctx.clearRect(0, 0, innerWidth, innerHeight); for (let i = 0; i < particlesArray.length; i++) { particlesArray[i].update(); } connect(); }
    function connect() { for (let a = 0; a < particlesArray.length; a++) { for (let b = a; b < particlesArray.length; b++) { let distance = ((particlesArray[a].x - particlesArray[b].x) ** 2) + ((particlesArray[a].y - particlesArray[b].y) ** 2); if (distance < (canvas.width / 8) * (canvas.height / 8)) { let opacity = 1 - (distance / 20000); ctx.strokeStyle = `rgba(215, 186, 255, ${opacity})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(particlesArray[a].x, particlesArray[a].y); ctx.lineTo(particlesArray[b].x, particlesArray[b].y); ctx.stroke(); } } } }
    window.addEventListener('resize', () => { canvas.width = innerWidth; canvas.height = innerHeight; init(); });
    init(); animate();
}

document.addEventListener('DOMContentLoaded', function() { // This is the only DOMContentLoaded listener now

    const pageLink = document.querySelector('a.about-me-link');
    if (pageLink) {
        pageLink.addEventListener('click', function(e) {
            e.preventDefault();
            const destination = this.href;
            document.body.classList.add('fade-out');
            setTimeout(() => { window.location.href = destination; }, 500);
        });
    }

    const subtitleElement = document.getElementById('typing-subtitle');
    const phrases = ["// I'm Charles", "// A Future Dev"];
    if (subtitleElement) {
        let phraseIndex = 0; let charIndex = 0; let isDeleting = false;
        function typeLoop() {
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) { subtitleElement.textContent = currentPhrase.substring(0, charIndex - 1); charIndex--; if (charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; } } else { subtitleElement.textContent = currentPhrase.substring(0, charIndex + 1); charIndex++; if (charIndex === currentPhrase.length) { isDeleting = true; setTimeout(typeLoop, 2000); return; } }
            setTimeout(typeLoop, isDeleting ? 100 : 150);
        }
        typeLoop();
    }

    const music = document.getElementById('background-music');
    const playButton = document.getElementById('play-button');
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');
    const songTitle = document.getElementById('song-title');
    const volumeControl = document.getElementById('volume-control');
    
    const playlist = [
        { title: "Radiohead - Let Down", src: "music/Radiohead - Letdown.mp3" },
        { title: "Al James, Muric - Mood (Official Lyric Video)", src: "music/Al James, Muric - Mood (Official Lyric Video).mp3" },
        { title: "Malaking P (Rich N Shit Remix)", src: "music/Malaking P (Rich N Shit Remix).mp3" },
        { title: "Because - Marlbolo Black", src: "music/MB.mp3" },
        { title: "Summer Madness", src: "music/Shanti Dope feat. Buddahbeads & HELLMERRY - Summer Madness (Official Lyric Video).mp3" }
    ];

    let trackIndex = 0;

    function loadTrack(index, time = 0) {
        trackIndex = index;
        songTitle.textContent = playlist[trackIndex].title;
        music.src = playlist[trackIndex].src;
        music.currentTime = time;
        music.load();
    }
    function playTrack() { music.play(); playButton.classList.replace('fa-play', 'fa-pause'); }
    function pauseTrack() { music.pause(); playButton.classList.replace('fa-pause', 'fa-play'); }
    function prevTrack() { trackIndex = (trackIndex - 1 + playlist.length) % playlist.length; loadTrack(trackIndex); playTrack(); }
    function nextTrack() { trackIndex = (trackIndex + 1) % playlist.length; loadTrack(trackIndex); playTrack(); }

    function savePlayerState() {
        if (!music.src) return;
        const state = {
            trackIndex: trackIndex,
            time: music.currentTime,
            volume: music.volume,
            isPlaying: !music.paused
        };
        sessionStorage.setItem('musicPlayerState', JSON.stringify(state));
    }

    function loadPlayerState() {
        const stateJSON = sessionStorage.getItem('musicPlayerState');
        if (stateJSON) {
            const state = JSON.parse(stateJSON);
            loadTrack(state.trackIndex);
            music.volume = state.volume;
            volumeControl.value = state.volume;

            music.addEventListener('loadedmetadata', () => {
                music.currentTime = state.time;
                if (state.isPlaying) { playTrack(); } 
                else { pauseTrack(); }
            }, { once: true });
        } else {
            loadTrack(0);
            music.volume = volumeControl.value;
        }
    }
    
    window.addEventListener('beforeunload', savePlayerState);

    if (playButton) playButton.addEventListener('click', () => (music.paused ? playTrack() : pauseTrack()));
    if (prevButton) prevButton.addEventListener('click', prevTrack);
    if (nextButton) nextButton.addEventListener('click', nextTrack);
    if (music) music.addEventListener('ended', nextTrack);
    if (volumeControl) volumeControl.addEventListener('input', e => music.volume = e.target.value);

    loadPlayerState();
});