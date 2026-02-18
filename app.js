// Sample Recipe Data
const recipes = [
  { title: "Pasta Alfredo", difficulty: "easy", time: 20 },
  { title: "Chicken Curry", difficulty: "medium", time: 40 },
  { title: "Beef Wellington", difficulty: "hard", time: 90 },
  { title: "Grilled Cheese", difficulty: "easy", time: 10 },
  { title: "Fried Rice", difficulty: "medium", time: 25 },
  { title: "Chocolate Cake", difficulty: "hard", time: 60 },
  { title: "Salad Bowl", difficulty: "easy", time: 15 },
  { title: "Biryani", difficulty: "hard", time: 75 }
];

// State
let currentFilter = "all";
let currentSort = "none";

// DOM
const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// Render Function
const renderRecipes = (recipeArray) => {
  recipeContainer.innerHTML = recipeArray.map(recipe => `
    <div class="recipe-card">
      <h3>${recipe.title}</h3>
      <div class="recipe-info">
        <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
        <p><strong>Time:</strong> ${recipe.time} mins</p>
      </div>
    </div>
  `).join("");
};

// Filter Functions (Pure)
const filterByDifficulty = (recipes, level) =>
  recipes.filter(recipe => recipe.difficulty === level);

const filterByTime = (recipes, maxTime) =>
  recipes.filter(recipe => recipe.time <= maxTime);

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
    case "medium":
    case "hard":
      return filterByDifficulty(recipes, filterType);
    case "quick":
      return filterByTime(recipes, 30);
    default:
      return recipes;
  }
};

// Sort Functions (Copy before sort)
const sortByName = (recipes) =>
  [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
  [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return sortByName(recipes);
    case "time":
      return sortByTime(recipes);
    default:
      return recipes;
  }
};

// Update Active Buttons
const updateActiveButtons = () => {
  filterButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sort === currentSort);
  });
};

// Main Update Function
const updateDisplay = () => {
  let result = recipes;
  result = applyFilter(result, currentFilter);
  result = applySort(result, currentSort);
  renderRecipes(result);
  updateActiveButtons();
};

// Event Listeners
filterButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    currentFilter = e.target.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    currentSort = e.target.dataset.sort;
    updateDisplay();
  });
});

// Initialize
updateDisplay();
