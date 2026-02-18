
const staticMovies = [
    { id: 1, title: "Интерстеллар", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6vCU6mgQj2vun.jpg" },
    { id: 2, title: "Аватар: Су жолы", poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg" },
    { id: 3, title: "Өрмекші-адам", poster: "https://image.tmdb.org/t/p/w500/u3bZgnk9vDf2nNZp29biQj21uvL.jpg" },
    { id: 4, title: "Бэтмен", poster: "https://image.tmdb.org/t/p/w500/5P8v2YvBasejPfoKpZ9hZ9RSTvW.jpg" },
    { id: 5, title: "Джон Уик 4", poster: "Снимок экрана 2026-02-17 в 20.35.39.png" },
    { id: 6, title: "Оппенгеймер", poster: "https://image.tmdb.org/t/p/w500/8Gxv2mYmUpeT9xU9Sbsnfsj0YmC.jpg" },
    { id: 7, title: "Дюна: Екінші бөлім", poster: "https://image.tmdb.org/t/p/w500/czembS0R7ogmCz7oYp7S6pPqZtV.jpg" },
    { id: 8, title: "Қасқырдың мекені", poster: "https://image.tmdb.org/t/p/w500/j9mH1D34ABpS9Yp9S2pXpYmX9P.jpg" },
    { id: 9, title: "Топ Ган: Мэверик", poster: "https://image.tmdb.org/t/p/w500/62HCnUTziL79KWvXW7S5vFeR7io.jpg" },
    { id: 10, title: "Кинжал", poster: "https://image.tmdb.org/t/p/w500/mY7712v9Y6Y6r6Y6r6Y6r6Y6r6Y.jpg" }
];

let favorites = JSON.parse(localStorage.getItem('favs')) || [];

window.onload = () => {
    renderMovies(staticMovies, 'popular-list');
};

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(pageId).style.display = 'block';
    if(pageId === 'favorites') displayFavorites();
}

function renderMovies(movies, elementId) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    movies.forEach(movie => {
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        movieEl.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="info">
                <h3>${movie.title}</h3>
                <button onclick="addToFav('${movie.id}', '${movie.title}', '${movie.poster}')">❤️ Лайк</button>
            </div>
        `;
        container.appendChild(movieEl);
    });
}

function addToFav(id, title, poster) {
    if (!favorites.find(m => m.id == id)) {
        favorites.push({id, title, poster});
        localStorage.setItem('favs', JSON.stringify(favorites));
        alert('Таңдаулыға қосылды!');
    }
}

function displayFavorites() {
    const container = document.getElementById('fav-list');
    container.innerHTML = favorites.length ? '' : '<p>Әзірге ештеңе жоқ</p>';
    favorites.forEach(movie => {
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        movieEl.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <h3>${movie.title}</h3>
        `;
        container.appendChild(movieEl);
    });
}

function searchMovies() {
    const term = document.getElementById('query').value.toLowerCase();
    const filtered = staticMovies.filter(m => m.title.toLowerCase().includes(term));
    renderMovies(filtered, 'search-results');
}