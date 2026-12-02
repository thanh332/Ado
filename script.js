
// ============================
// ADO — BLUE REVERIE
// ============================


// SONG DATENBANK

const songs = [

    {
        title: "Usseewa",
        japanese: "うっせぇわ",
        year: 2020,
        category: "Rebellion",
        description:
            "Ados grosser Durchbruch. Ein rebellischer Aufschrei gegen gesellschaftliche Erwartungen und den Druck, sich anzupassen."
    },

    {
        title: "Odo",
        japanese: "踊",
        year: 2021,
        category: "Dance",
        description:
            "Elektronische Beats, explosive Energie und eine aussergewöhnlich dynamische Gesangsperformance."
    },

    {
        title: "Gira Gira",
        japanese: "ギラギラ",
        year: 2021,
        category: "Emotion",
        description:
            "Ein emotionales Lied über Schönheit, Selbstzweifel und die Suche nach Selbstakzeptanz."
    },

    {
        title: "Readymade",
        japanese: "レディメイド",
        year: 2020,
        category: "Rebellion",
        description:
            "Jazzige Bläser, schnelle Rhythmen und Ados unverwechselbare rebellische Stimme."
    },

    {
        title: "New Genesis",
        japanese: "新時代",
        year: 2022,
        category: "Anime",
        description:
            "Die Titelmusik von One Piece Film: Red. Ein kraftvoller Song über Freiheit und eine neue Welt."
    },

    {
        title: "Backlight",
        japanese: "逆光",
        year: 2022,
        category: "Anime",
        description:
            "Ein intensiver Rocksong aus One Piece Film: Red, komponiert von Vaundy."
    },

    {
        title: "Tot Musica",
        japanese: "トットムジカ",
        year: 2022,
        category: "Anime",
        description:
            "Ein düsteres, dramatisches und beinahe bedrohliches musikalisches Meisterwerk aus Film Red."
    },

    {
        title: "I'm Invincible",
        japanese: "私は最強",
        year: 2022,
        category: "Anime",
        description:
            "Ein energiegeladenes Lied über Stärke und Selbstvertrauen aus One Piece Film: Red."
    },

    {
        title: "Fleeting Lullaby",
        japanese: "ウタカタララバイ",
        year: 2022,
        category: "Anime",
        description:
            "Schnelle Rap-Passagen und komplexe Gesangswechsel zeigen Ados musikalische Vielseitigkeit."
    },

    {
        title: "Show",
        japanese: "唱",
        year: 2023,
        category: "Dance",
        description:
            "Ein explosiver Mix aus elektronischer Musik, Pop und Club-Sounds."
    },

    {
        title: "Kura Kura",
        japanese: "クラクラ",
        year: 2023,
        category: "Anime",
        description:
            "Das Opening der zweiten Staffel von Spy × Family. Verspielt, schnell und voller Energie."
    },

    {
        title: "Aishite Aishite Aishite",
        japanese: "愛して愛して愛して",
        year: 2023,
        category: "Cover",
        description:
            "Ados intensive Interpretation des bekannten Vocaloid-Songs von Kikuo."
    },

    {
        title: "God-ish",
        japanese: "神っぽいな",
        year: 2023,
        category: "Cover",
        description:
            "Eine beeindruckende Interpretation des Vocaloid-Songs von PinocchioP."
    },

    {
        title: "RuLe",
        japanese: "ルル",
        year: 2024,
        category: "Rebellion",
        description:
            "Ein aggressiver und kraftvoller Song mit provokanter Energie."
    },

    {
        title: "Value",
        japanese: "Value",
        year: 2024,
        category: "Emotion",
        description:
            "Ein emotionaler Song mit dynamischen Stimmwechseln und intensiver Atmosphäre."
    },

    {
        title: "Himawari",
        japanese: "向日葵",
        year: 2023,
        category: "Emotion",
        description:
            "Eine sanftere Seite von Ado. Ein gefühlvolles Lied mit warmer und hoffnungsvoller Atmosphäre."
    },

    {
        title: "Ashura-chan",
        japanese: "阿修羅ちゃん",
        year: 2021,
        category: "Dance",
        description:
            "Ein schneller und energiegeladener Song mit verspieltem Gesang und starken Rhythmen."
    },

    {
        title: "Domestic De Violence",
        japanese: "ドメスティックでバイオレンス",
        year: 2022,
        category: "Rebellion",
        description:
            "Ein intensiver Song aus dem Debütalbum Kyougen mit rauem und ausdrucksstarkem Gesang."
    }

];


// ALBEN DATENBANK

const albums = [

    {
        symbol: "狂言",
        title: "Kyougen",
        year: 2022,
        description:
            "Ados erstes Studioalbum mit bekannten Songs wie Usseewa, Odo und Gira Gira."
    },

    {
        symbol: "歌",
        title: "Uta's Songs",
        year: 2022,
        description:
            "Das musikalische Album zu One Piece Film: Red mit sieben Songs des Charakters Uta."
    },

    {
        symbol: "歌ってみた",
        title: "Utattemita Album",
        year: 2023,
        description:
            "Ein Coveralbum mit bekannten Vocaloid-Songs und anderen japanischen Liedern."
    },

    {
        symbol: "残夢",
        title: "Zanmu",
        year: 2024,
        description:
            "Ados zweites Studioalbum mit Songs wie Show, Value und RuLe."
    },

    {
        symbol: "青",
        title: "Best Adobum",
        year: 2025,
        description:
            "Eine Sammlung bekannter Songs zum fünfjährigen Jubiläum ihres Major-Debüts."
    }

];


// VARIABLEN

const searchInput = document.getElementById("search");
const tracksContainer = document.getElementById("tracks");
const filtersContainer = document.getElementById("filters");
const favoritesContainer = document.getElementById("favorites");
const favoriteCount = document.getElementById("favCount");
const songCount = document.getElementById("count");
const albumGrid = document.getElementById("albumGrid");

let currentFilter = "Alle";
let favorites = [];


// GESPEICHERTE FAVORITEN LADEN

try {

    const savedFavorites = JSON.parse(
        localStorage.getItem("ado-favorites") || "[]"
    );

    if (Array.isArray(savedFavorites)) {

        favorites = savedFavorites.filter(title =>
            songs.some(song => song.title === title)
        );

    }

} catch (error) {

    favorites = [];

}


// KATEGORIEN

const categories = [

    "Alle",
    "Rebellion",
    "Dance",
    "Emotion",
    "Anime",
    "Cover"

];


// FILTER BUTTONS ERSTELLEN

function renderFilters() {

    filtersContainer.innerHTML = "";

    categories.forEach(category => {

        const button = document.createElement("button");

        button.textContent = category;

        button.classList.toggle(
            "active",
            category === currentFilter
        );

        button.setAttribute(
            "aria-pressed",
            category === currentFilter
        );

        button.addEventListener("click", () => {

            currentFilter = category;

            renderFilters();
            renderSongs();

        });

        filtersContainer.appendChild(button);

    });

}


// SONGS ANZEIGEN

function renderSongs() {

    const query = searchInput.value
        .toLowerCase()
        .trim();

    const filteredSongs = songs.filter(song => {

        const matchesCategory =
            currentFilter === "Alle" ||
            song.category === currentFilter;

        const searchableText = [

            song.title,
            song.japanese,
            song.category,
            song.description,
            song.year

        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(query);

        return matchesCategory && matchesSearch;

    });


    songCount.textContent =
        filteredSongs.length + " Songs gefunden";

    tracksContainer.innerHTML = "";


    if (filteredSongs.length === 0) {

        tracksContainer.innerHTML = `
            <p>
                Keine Songs gefunden.
                Versuche einen anderen Suchbegriff.
            </p>
        `;

        return;

    }


    filteredSongs.forEach(song => {

        const card = document.createElement("article");

        card.classList.add("tile");

        const isFavorite =
            favorites.includes(song.title);

        const youtubeLink =
            "https://www.youtube.com/results?search_query=" +
            encodeURIComponent("Ado " + song.title + " official");


        card.innerHTML = `

            <button
                class="heart ${isFavorite ? "active" : ""}"
                aria-label="Favorit umschalten"
                aria-pressed="${isFavorite}">

                ${isFavorite ? "♥" : "♡"}

            </button>

            <span class="symbol">
                ${song.japanese}
            </span>

            <h3>
                ${song.title}
            </h3>

            <span class="tag">
                ${song.year} / ${song.category}
            </span>

            <p>
                ${song.description}
            </p>

            <a href="${youtubeLink}"
               target="_blank"
               rel="noopener">

                ▶ Auf YouTube suchen

            </a>

        `;


        const heartButton =
            card.querySelector(".heart");

        heartButton.addEventListener("click", () => {

            toggleFavorite(song.title);

        });


        tracksContainer.appendChild(card);

    });

}


// FAVORITEN HINZUFÜGEN UND ENTFERNEN

function toggleFavorite(title) {

    if (favorites.includes(title)) {

        favorites = favorites.filter(
            favorite => favorite !== title
        );

    } else {

        favorites.push(title);

    }


    try {

        localStorage.setItem(
            "ado-favorites",
            JSON.stringify(favorites)
        );

    } catch (error) {

        console.log(
            "Favoriten konnten nicht dauerhaft gespeichert werden."
        );

    }


    renderSongs();
    renderFavorites();

}


// FAVORITEN ANZEIGEN

function renderFavorites() {

    favoritesContainer.innerHTML = "";

    favoriteCount.textContent = favorites.length;


    if (favorites.length === 0) {

        favoritesContainer.innerHTML = `
            <p>
                Du hast noch keine Lieblingssongs
                gespeichert. Klicke auf ein Herz ♡
            </p>
        `;

        return;

    }


    favorites.forEach(title => {

        const button = document.createElement("button");

        button.textContent = "♥ " + title + " ×";

        button.setAttribute(
            "aria-label",
            title + " aus Favoriten entfernen"
        );

        button.addEventListener("click", () => {

            toggleFavorite(title);

        });

        favoritesContainer.appendChild(button);

    });

}


// ALBEN ANZEIGEN

function renderAlbums() {

    albumGrid.innerHTML = "";

    albums.forEach(album => {

        const card = document.createElement("article");

        card.classList.add("tile");

        const spotifyLink =
            "https://open.spotify.com/search/" +
            encodeURIComponent("Ado " + album.title);


        card.innerHTML = `

            <span class="symbol">
                ${album.symbol}
            </span>

            <h3>
                ${album.title}
            </h3>

            <span class="tag">
                ${album.year}
            </span>

            <p>
                ${album.description}
            </p>

            <a href="${spotifyLink}"
               target="_blank"
               rel="noopener">

                Album auf Spotify suchen ↗

            </a>

        `;

        albumGrid.appendChild(card);

    });

}


// SUCHFUNKTION

searchInput.addEventListener("input", renderSongs);


// SCROLL ANIMATIONEN

if ("IntersectionObserver" in window) {

    document.body.classList.add("js");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.05
        }

    );


    document.querySelectorAll(
        "main section:not(.hero)"
    ).forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

}


// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "show",
        window.scrollY > 400
    );

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth"

    });

});


// WEBSITE INITIALISIEREN

renderFilters();
renderSongs();
renderFavorites();
renderAlbums();

console.log("ADO — Blue Reverie loaded successfully.");
