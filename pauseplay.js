document.addEventListener('DOMContentLoaded', function() {
  const video = document.getElementById('videoPlayer');
  const playBtn = document.getElementById('playBtn');
  const pauseBtn = document.getElementById('pauseBtn');

  // Play button click
  playBtn.addEventListener('click', function() {
    video.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
  });

  // Pause button click
  pauseBtn.addEventListener('click', function() {
    video.pause();
    pauseBtn.style.display = 'none';
    playBtn.style.display = 'inline-block';
  });

  // Auto-toggle buttons based on video state
  video.addEventListener('play', function() {
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
  });

  video.addEventListener('pause', function() {
    pauseBtn.style.display = 'none';
    playBtn.style.display = 'inline-block';
  });

  // Initial state: show play if video is paused (default)
  if (video.paused) {
    playBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
  }
});
