// var audio = document.createElement('audio');
// audio.setAttribute('src','sound.mp3');
// audio.loop=true;
// audio.play(play);

var audio = document.createElement('audio');
audio.src = 'sound.mp3';
audio.loop = true;

// Play after a user interaction
document.addEventListener('click', function() {
    audio.play().catch(function(error) {
        console.error("Audio playback failed:", error);
    });
});
