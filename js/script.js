"use strict";

window.addEventListener("load", initialise);
let selectedGenre = "All";
let selectedMultiplayer = "All";
let currentPage = 1;
let numberOfGamesPerPage = 14;
let genreSelect, multiplayerContainer, messageParagraph, gamesContainer, pagination;
function initialise() {

    genreSelect = document.getElementById("genreFilter");
    multiplayerContainer = document.getElementById("multiplayerFilters");
    messageParagraph = document.getElementById("message");
    gamesContainer = document.getElementById("gamesContainer");
    pagination = document.getElementById("pagination");

    fillGenreSelect();
    createMultiplayerRadioButtons();
    UpdateGameOverview();

    //event → het object dat vertelt wat er veranderd is
    //event.target → het element waar de wijziging gebeurde (genreSelect)
    //event.target.value → de waarde die is geselecteerd
    genreSelect.addEventListener("change", function (event) { updateGenre(event.target.value) });
    multiplayerContainer.addEventListener("change", function (event) { updateMultiplayer(event.target.value) });
}

function ShowGameOverview(gamesList) {
    gamesContainer.innerHTML = "";

    if (gamesList.length === 0) {
        messageParagraph.textContent = "No Games found!";
    }
    else {
        messageParagraph.textContent = "";
    }

    for (let i = 0; i < gamesList.length; i++) {
        const game = gamesList[i];

        const card = document.createElement("card");
        const img = document.createElement('img');
        const title = document.createElement("h3");

        if (game.cover !== undefined && game.cover !== "") {
            img.src = game.cover;
        }
        else {
            img.src = "https://via.placeholder.com/200x220?text=Geen+Afbeelding";
        }

        img.title = "Developer: " + game.developer + "\nReleaseYear: " + game.releaseYear;

        if (game.title !== undefined) {
            title.textContent = game.title;
        }
        else {
            title.textContent = "No title available!";
        }
        card.appendChild(img);
        card.appendChild(title);
        gamesContainer.appendChild(card);
    }
}

function getUniqueGenres() {
    const genres = ["All"];

    for (let i = 0; i < games.length; i++) {
        const genre = games[i].genre;

        if (!genres.includes(genre)) {
            genres.push(genre);
        }
    }
    return genres;
}

function fillGenreSelect() {

    const genres = getUniqueGenres();

    for (let i = 0; i < genres.length; i++) {
        const option = document.createElement("option");
        option.value = genres[i];
        option.textContent = genres[i];
        genreSelect.appendChild(option);
    }
}

function createMultiplayerRadioButtons() {
    const options = ["All", "Yes", "No"];

    for (let i = 0; i < options.length; i++) {
        const label = document.createElement("label");
        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "multiplayer";   // zordt ervoor dat de buttons als group werken
        radio.value = options[i];

        if (options[i] === "All") {       //zorgt dat all onmiddelijk geselecteerd is
            radio.checked = true;
        }

        label.appendChild(radio);
        label.append(options[i]);
        multiplayerContainer.appendChild(label);
    }
}

function filterGenreAndMultiplayer() {
    const filteredGames = [];

    for (let i = 0; i < games.length; i++) {
        const game = games[i];

        let equalGenre = false;
        let equalMultiplayer = false;

        if (selectedGenre === "All" || game.genre === selectedGenre) {
            equalGenre = true;
        }
        else {
            equalGenre = false;
        }

        if (selectedMultiplayer === "All" || (selectedMultiplayer === "Yes" && game.multiplayer === true) ||
            (selectedMultiplayer === "No" && game.multiplayer === false)) {
            equalMultiplayer = true;
        }

        if (equalGenre && equalMultiplayer) {
            filteredGames.push(game);
        }
    }
    return filteredGames;
}
function getGamesForCurrentPage(filteredGames) {                    // voor de paginatie, deze berekend de paginas

    let startIndex = (currentPage - 1) * numberOfGamesPerPage;

    if (startIndex >= filteredGames.length) {
        startIndex = 0;
        currentPage = 1;
    }

    let endIndex = startIndex + numberOfGamesPerPage;

    if (endIndex > filteredGames.length) {
        endIndex = filteredGames.length;
    }

    return filteredGames.slice(startIndex, endIndex);

}

function UpdateGameOverview() {
    const filteredGames = filterGenreAndMultiplayer();

    if (filteredGames.length === 0) {
        messageParagraph.textContent = "No Games are found!"
        gamesContainer.innerHTML = "";
        pagination.innerHTML = "";
        return
    }
    else {
        messageParagraph.textContent = "";
    }

    const gamesOnPage = getGamesForCurrentPage(filteredGames);     //=> dit is voor de paginatie gamesonpage in ShowGameOverview veranderen door filteredGames 
    ShowGameOverview(gamesOnPage);                                 // als je zonder paginatie wilt werken.
    showPaginationButtons(filteredGames.length);                //wordt toegevoegd voor de paginatie
}

function updateGenre(newGenre) { // update functionn per filter met de updateGameOverview waarbij we later event.target.value bij gebruiken
    selectedGenre = newGenre;
    currentPage = 1;
    UpdateGameOverview();
}

function updateMultiplayer(newOption) {
    selectedMultiplayer = newOption;
    currentPage = 1;
    UpdateGameOverview();
}

function showPaginationButtons(totalNumberOfGames) {
    pagination.innerHTML = "";

    const numberOfPages = Math.ceil(totalNumberOfGames / numberOfGamesPerPage);

    if (numberOfPages <= 1) {
        return;
    }
    for (let i = 1; i <= numberOfPages; i++) {   // => moet i=1 zijn om buttons vanaf 1 te hebben!!! EN <= om de rest van de buttons te genereren niet enkel <
        const button = document.createElement("button")
        button.textContent = i;
        // click event die de game overview update en telkens de huidige pagina aanpast
        button.addEventListener("click", function () { currentPage = i; UpdateGameOverview() });

        pagination.appendChild(button);
    }
}

