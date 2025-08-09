const songs = [
  {
    title: "Kanimaa",
    artist: "Retro",
    src: "music/Kanimaa.mp3",
    cover: "covers/cover1.jpg"
  },
  {
    title: "Kenjurane",
    artist: "Thalaivan Thalaivii",
    src: "music/Kenjurane.mp3",
    cover: "covers/cover2.jpg"
  },
  {
    title: "Muththa Mazhai",
    artist: "Reprise",
    src: "music/MuththaMazhai.mp3",
    cover: "covers/cover3.jpg"
  }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
}

function playSong() {
  audio.play();
  playBtn.innerHTML = `<i class="fa fa-pause"></i>`;
}

function pauseSong() {
  audio.pause();
  playBtn.innerHTML = `<i class="fa fa-play"></i>`;
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % songs.length;
  loadSong(songs[index]);
  playSong();
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(songs[index]);
  playSong();
});

audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
  progress.max = Math.floor(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  progress.value = audio.currentTime;
  current.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

function formatTime(time) {
  let minutes = Math.floor(time / 60);
  let seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// Initial Load
loadSong(songs[index]);
volume.value = 0.5;
audio.volume = 0.5;
