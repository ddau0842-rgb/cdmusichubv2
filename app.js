let songs = [];
let currentIndex = -1;
const audio = new Audio();

document.addEventListener('DOMContentLoaded', async () => {
  songs = await fetch('songs.json').then(r => r.json());
  renderLibrary();
  initNav();
  initPlayer();
});

function renderLibrary() {
  const grid = document.getElementById('songGrid');
  grid.innerHTML = '';
  songs.forEach((song, idx) => {
    const tpl = document.getElementById('songCardTemplate');
    const node = tpl.content.cloneNode(true);
    node.querySelector('.cover').src = song.cover;
    node.querySelector('.title').textContent = song.title;
    node.querySelector('.artist').textContent = song.artist;
    node.querySelector('.genre').textContent = song.genre;
    node.querySelector('.play-btn').addEventListener('click', () => playSong(idx));
    node.querySelector('.like-btn').addEventListener('click', () => toggleFavorite(song.id));
    grid.appendChild(node);
  });
}

function playSong(idx) {
  currentIndex = idx;
  audio.src = songs[idx].file;
  audio.play();
  document.getElementById('nowPlaying').textContent = songs[idx].title + ' — ' + songs[idx].artist;
}

function initPlayer() {
  document.getElementById('playPauseBtn').addEventListener('click', () => {
    if (audio.paused) audio.play(); else audio.pause();
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentIndex > 0) playSong(currentIndex - 1);
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentIndex < songs.length - 1) playSong(currentIndex + 1);
  });

  const seekBar = document.getElementById('seekBar');
  audio.addEventListener('timeupdate', () => {
    seekBar.value = (audio.currentTime / audio.duration) * 100 || 0;
  });
  seekBar.addEventListener('input', e => {
    audio.currentTime = (e.target.value / 100) * audio.duration;
  });
}

function initNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      document.getElementById(`${btn.dataset.view}View`).classList.add('active');
    });
  });
}

function toggleFavorite(id) {
  let favs = JSON.parse(localStorage.getItem('favorites') || '[]');
  if (favs.includes(id)) favs = favs.filter(f => f !== id); else favs.push(id);
  localStorage.setItem('favorites', JSON.stringify(favs));
  renderFavorites();
}

function renderFavorites() {
  const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
  const grid = document.getElementById('favoritesGrid');
  grid.innerHTML = '';
  songs.filter(s => favs.includes(s.id)).forEach((song, idx) => {
    const tpl = document.getElementById('songCardTemplate');
    const node = tpl.content.cloneNode(true);
    node.querySelector('.cover').src = song.cover;
    node.querySelector('.title').textContent = song.title;
    node.querySelector('.artist').textContent = song.artist;
    node.querySelector('.genre').textContent = song.genre;
    node.querySelector('.play-btn').addEventListener('click', () => playSong(idx));
    grid.appendChild(node);
  });
}
