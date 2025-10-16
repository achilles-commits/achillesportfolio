document.addEventListener('DOMContentLoaded', function() {
    const music = document.getElementById('portfolio-music');
    const playButton = document.getElementById('portfolio-play-button');
    const playerContainer = document.querySelector('.floating-player');

    function savePlayerState() {
        if (!music || !music.src) return;
        const stateJSON = sessionStorage.getItem('musicPlayerState');
        if (stateJSON) {
            const state = JSON.parse(stateJSON);
            state.time = music.currentTime;
            state.isPlaying = !music.paused;
            sessionStorage.setItem('musicPlayerState', JSON.stringify(state));
        }
    }

    function loadPlayerState() {
        const stateJSON = sessionStorage.getItem('musicPlayerState');
        if (stateJSON) {
            playerContainer.style.display = 'flex';
            const state = JSON.parse(stateJSON);
            
            const playlistSources = [ "music/Radiohead - Let Down.mp3", "music/Al James, Muric - Mood (Official Lyric Video).mp3", "music/Malaking P (Rich N Shit Remix).mp3", "music/MB.mp3", "music/Shanti Dope feat. Buddahbeads & HELLMERRY - Summer Madness (Official Lyric Video).mp3" ];
            music.src = playlistSources[state.trackIndex];
            music.volume = state.volume;

            music.addEventListener('loadedmetadata', () => {
                music.currentTime = state.time;
                if (state.isPlaying) {
                    music.play();
                    playButton.classList.replace('fa-play', 'fa-pause');
                } else {
                    music.pause();
                    playButton.classList.replace('fa-pause', 'fa-play');
                }
            }, { once: true });
            music.load();
        } else {
            playerContainer.style.display = 'none';
        }
    }

    function togglePlayPause() {
        if (!music.src) return;
        if (music.paused) {
            music.play();
            playButton.classList.replace('fa-play', 'fa-pause');
        } else {
            music.pause();
            playButton.classList.replace('fa-pause', 'fa-play');
        }
        savePlayerState();
    }

    if(playButton) playButton.addEventListener('click', togglePlayPause);
    window.addEventListener('beforeunload', savePlayerState);

    music.addEventListener('ended', () => {
        playButton.classList.replace('fa-pause', 'fa-play');
        music.currentTime = 0;
        savePlayerState();
    });

    loadPlayerState();
});