var TOPMOVIESAPIURL =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
var SEARCHAPI =
  "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

var container = document.querySelector(".container");
var inp = document.querySelector("#inp");

async function getmovie(API) {
  try {
    var response = await fetch(API);
    if (!response.ok) {
      throw new Error('Network response was not ok ' + response.status);
    }
    var data = await response.json();
    showmovie(data.results);
  } catch (error) {
    console.error('Fetch error:', error);
    container.innerHTML = "<p>Error loading movies. Please try again later.</p>";
  }
}


function showmovie(movies) {
  container.innerHTML = "";
  movies.forEach((data) => {
    var box = document.createElement("div");
    box.classList.add("card");
    box.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w1280${data.poster_path}" alt="${data.title}">
      <div class="overview">
        <h6>${data.title}</h6>
        <div>Rating: ${data.vote_average}</div>
        <p>${data.overview}</p>
      </div>
    `;
    container.appendChild(box);
  });
}

getmovie(TOPMOVIESAPIURL);

inp.addEventListener("keyup", function (e) {
  var query = e.target.value.trim();
  if (query === "") {
    getmovie(TOPMOVIESAPIURL);
  } else {
    getmovie(SEARCHAPI + encodeURIComponent(query));
  }
});
