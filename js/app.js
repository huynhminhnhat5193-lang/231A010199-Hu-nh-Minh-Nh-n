const movies = [
  {
    title: "The Matrix",
    year: 1999,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    poster: "images/matrix.jpg",
    description: "Một hacker khám phá sự thật về thế giới.",
    director: "Wachowski",
    actors: "Keanu Reeves"
  },
  {
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    poster: "images/inception.jpg",
    description: "Xâm nhập vào giấc mơ.",
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio"
  },
  {
    title: "Titanic",
    year: 1997,
    genres: ["Tình cảm", "Chính kịch"],
    poster: "images/titanic.jpg",
    description: "Chuyện tình trên tàu Titanic.",
    director: "James Cameron",
    actors: "Leonardo DiCaprio"
  },
  {
    title: "Avengers: Endgame",
    year: 2019,
    genres: ["Hành động", "Siêu anh hùng"],
    poster: "images/endgame.jpg",
    description: "Trận chiến cuối cùng của Avengers.",
    director: "Russo Brothers",
    actors: "Robert Downey Jr."
  },
  {
  title: "Interstellar",
  year: 2014,
  genres: ["Khoa học viễn tưởng", "Chính kịch"],
  poster: "images/interstellar.jpg",
  description: "Hành trình xuyên không gian để cứu lấy nhân loại.",
  director: "Christopher Nolan",
  actors: "Matthew McConaughey"
},
{
  title: "John Wick",
  year: 2014,
  genres: ["Hành động", "Tội phạm"],
  poster: "images/johnwick.jpg",
  description: "Sát thủ huyền thoại quay trở lại trả thù.",
  director: "Chad Stahelski",
  actors: "Keanu Reeves"
},
{
  title: "Parasite",
  year: 2019,
  genres: ["Chính kịch", "Kinh dị"],
  poster: "images/parasite.jpg",
  description: "Cuộc sống của hai gia đình với khoảng cách giàu nghèo.",
  director: "Bong Joon-ho",
  actors: "Song Kang-ho"
},
{
  title: "Spider-Man: No Way Home",
  year: 2021,
  genres: ["Hành động", "Siêu anh hùng"],
  poster: "images/spiderman.jpg",
  description: "Đa vũ trụ bị phá vỡ khi Spider-Man nhờ Doctor Strange giúp đỡ.",
  director: "Jon Watts",
  actors: "Tom Holland"
},
{
  title: "Your Name",
  year: 2016,
  genres: ["Hoạt hình", "Tình cảm"],
  poster: "images/yourname.jpg",
  description: "Hai người xa lạ bị hoán đổi thân xác qua không gian và thời gian.",
  director: "Makoto Shinkai",
  actors: "Ryunosuke Kamiki"
},
{
  title: "The Dark Knight",
  year: 2008,
  genres: ["Hành động", "Tội phạm"],
  poster: "images/darkknight.jpg",
  description: "Batman đối đầu với Joker – kẻ phản diện nguy hiểm nhất.",
  director: "Christopher Nolan",
  actors: "Christian Bale"
}
];

const movieList = document.getElementById("movieList");
const genreList = document.getElementById("genreList");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalDescription = document.getElementById("modalDescription");
const modalDirector = document.getElementById("modalDirector");
const modalActors = document.getElementById("modalActors");

/* Render phim */
function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const div = document.createElement("div");
    div.className = "movie-card";
    div.innerHTML = `
      <img src="${movie.poster}">
      <div class="movie-info">
        <h4>${movie.title}</h4>
        <p>${movie.year}</p>
      </div>
    `;
    div.onclick = () => openModal(movie);
    movieList.appendChild(div);
  });
}

/* Thể loại */
const genres = [...new Set(movies.flatMap(m => m.genres))];
genres.forEach(g => {
  genreList.innerHTML += `
    <label><input type="checkbox" value="${g}"> ${g}</label><br>
  `;
});

/* Filter + Search + Debounce */
function debounce(fn, delay = 400) {
  let t;
  return () => {
    clearTimeout(t);
    t = setTimeout(fn, delay);
  };
}

function filterMovies() {
  const key = searchInput.value.toLowerCase();
  const checked = [...genreList.querySelectorAll("input:checked")].map(i => i.value);

  const result = movies.filter(m =>
    m.title.toLowerCase().includes(key) &&
    (checked.length === 0 || checked.some(g => m.genres.includes(g)))
  );

  renderMovies(result);
}

searchInput.addEventListener("input", debounce(filterMovies));
genreList.addEventListener("change", filterMovies);

/* Modal */
function openModal(movie) {
  modalPoster.src = movie.poster;
  modalTitle.textContent = movie.title;
  modalYear.textContent = movie.year;
  modalDescription.textContent = movie.description;
  modalDirector.textContent = movie.director || "Đang cập nhật";
  modalActors.textContent = movie.actors || "Đang cập nhật";

  modal.style.display = "block";
}

document.querySelector(".close").onclick = () => modal.style.display = "none";

/* Dark Mode + localStorage */
const toggle = document.getElementById("themeToggle");
if (localStorage.theme === "dark") {
  document.body.classList.add("dark-mode");
  toggle.checked = true;
}
toggle.onchange = () => {
  document.body.classList.toggle("dark-mode");
  localStorage.theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
};
renderMovies(movies);
