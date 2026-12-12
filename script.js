
const searchInput = document.getElementById("searchInput");
const gameItems = document.querySelectorAll(".game-item");
const categoryButtons = document.querySelectorAll(".category-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

// SEARCH AND FILTER GAMES
function filterGames() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    gameItems.forEach(game => {
        const gameName = game.querySelector("h4").textContent.toLowerCase();
        const category = game.dataset.category;

        const matchesSearch = gameName.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === category;

        if (matchesSearch && matchesCategory) {
            game.classList.remove("d-none");
            visibleCount++;
        } else {
            game.classList.add("d-none");
        }
    });

    noResults.classList.toggle("d-none", visibleCount !== 0);
}

searchInput.addEventListener("input", filterGames);

// CATEGORY BUTTONS
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterGames();
    });
});

// PLAY GAME BUTTONS
const gameModal = new bootstrap.Modal(
    document.getElementById("gameModal")
);

document.querySelectorAll(".play-btn").forEach(button => {
    button.addEventListener("click", () => {
        const gameName = button.dataset.game;

        document.getElementById("modalTitle").textContent = gameName;

        document.getElementById("modalMessage").textContent =
            "This is a demo game card. Add your actual game files to make it playable.";

        gameModal.show();
    });
});

// JOIN BUTTON
document.getElementById("joinBtn").addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = "Welcome!";
    document.getElementById("modalMessage").textContent =
        "Registration will be available soon.";

    gameModal.show();
});
