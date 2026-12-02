let movies = [];
async function getMovies(search = "Christmas") {
  const moviesGrid = document.getElementById("moviesGrid");
  const spinner = document.getElementById("loading-spinner");
  moviesGrid.innerHTML = "";
  spinner.style.display = "block";

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=9d0f1db9&s=${encodeURIComponent(search)}&type=movie`,
    );
    const data = await response.json();
    movies = data.Search || [];
    renderMovies(movies);
  } catch (error) {
    console.error("Unable to load movies:", error);
    moviesGrid.textContent = "Unable to load movies. Please try again.";
  } finally {
    spinner.style.display = "none";
  }
}
function renderMovies(movieList) {
  const moviesGrid = document.getElementById("moviesGrid");

  moviesGrid.innerHTML = movieList.map((movie) => `
    <div class="movie-card">
      <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}" />
    <h2 class="movie-card__title">${movie.Title}</h2>
    <p class="movie-card__year">${movie.Year}</p>
  </div>
`).join("");


}


document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const search = document.getElementById("searchInput").value;

  getMovies(search);
});
getMovies();

console.log("JavaScript is connected!");

document.getElementById("sortSelect").addEventListener("change", (event) => {
  const sorted = [...movies];

  switch (event.target.value) {
    case "a-z":
      sorted.sort((a, b) => a.Title.localeCompare(b.Title));
      break;
    case "z-a":
      sorted.sort((a, b) => b.Title.localeCompare(a.Title));
      break;
    case "newest":
      sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
      break;
    case "oldest":
      sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
      break;
  }

  renderMovies(sorted);
});