
/* =====================================
   SYMPHONY GAMER
   Pesquisa e filtros da página inicial
===================================== */

// Elementos da pesquisa e dos filtros
const searchInput = document.querySelector("#game-search");
const yearFilter = document.querySelector("#year-filter");
const genreFilter = document.querySelector("#genre-filter");
const clearButton = document.querySelector("#clear-filters");

// Cartões dos jogos
const gameCards = document.querySelectorAll(".game-card");

// Mensagem de resultados
const resultsMessage = document.querySelector("#results-message");

// Normaliza textos para facilitar a pesquisa
function normalizeText(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Executa a pesquisa e os filtros
function filterGames() {

    const searchTerm = normalizeText(searchInput?.value || "");
    const selectedYear = yearFilter?.value || "";
    const selectedGenre = genreFilter?.value || "";

    let visibleGames = 0;

    gameCards.forEach((card) => {

        const gameTitle = normalizeText(
            card.dataset.title || card.querySelector("h3")?.textContent || ""
        );

        const gameYear = card.dataset.year || "";
        const gameGenre = normalizeText(card.dataset.genre || "");

        // Verifica cada critério
        const matchesName = gameTitle.includes(searchTerm);

        const matchesYear =
            selectedYear === "" || gameYear === selectedYear;

        const matchesGenre =
            selectedGenre === "" ||
            gameGenre === normalizeText(selectedGenre);

        // Mostra ou esconde o cartão
        const shouldShow =
            matchesName && matchesYear && matchesGenre;

        card.style.display = shouldShow ? "" : "none";

        if (shouldShow) {
            visibleGames++;
        }
    });

    // Atualiza a mensagem de resultados
    if (resultsMessage) {
        if (visibleGames === 0) {
            resultsMessage.textContent = "Nenhum jogo encontrado.";
        } else {
            resultsMessage.textContent =
                `${visibleGames} jogo(s) encontrado(s).`;
        }
    }
}

// Pesquisa enquanto o visitante digita
if (searchInput) {
    searchInput.addEventListener("input", filterGames);
}

// Filtro por ano
if (yearFilter) {
    yearFilter.addEventListener("change", filterGames);
}

// Filtro por gênero
if (genreFilter) {
    genreFilter.addEventListener("change", filterGames);
}

// Limpa todos os filtros
if (clearButton) {
    clearButton.addEventListener("click", () => {

        if (searchInput) searchInput.value = "";
        if (yearFilter) yearFilter.value = "";
        if (genreFilter) genreFilter.value = "";

        filterGames();
    });
}

// Executa uma filtragem inicial
filterGames();
