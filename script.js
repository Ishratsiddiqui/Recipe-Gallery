const API_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
const CATEGORY_URL = 'https://www.themealdb.com/api/json/v1/1/categories.php';

const recipeContainer = document.getElementById('recipe-container');
const categoryNav = document.getElementById('category-nav');
const searchBar = document.getElementById('search-bar');

let allRecipes = [];

// Fetch all recipes
async function fetchRecipes(query = '') {
  const res = await fetch(API_URL + query);
  const data = await res.json();
  allRecipes = data.meals || [];
  renderRecipes(allRecipes);
}

// Fetch categories
async function fetchCategories() {
  const res = await fetch(CATEGORY_URL);
  const data = await res.json();
  renderCategories(data.categories);
}

// Render recipe cards
function renderRecipes(recipes) {
  recipeContainer.innerHTML = '';
  recipes.forEach(meal => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <h3>${meal.strMeal}</h3>
      <p>${meal.strCategory}</p>
    `;
    recipeContainer.appendChild(card);
  });
}

// Render category buttons
function renderCategories(categories) {
  const allBtn = document.createElement('button');
  allBtn.textContent = 'All';
  allBtn.onclick = () => fetchRecipes();
  categoryNav.appendChild(allBtn);

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = cat.strCategory;
    btn.onclick = () => filterByCategory(cat.strCategory);
    categoryNav.appendChild(btn);
  });
}

// Filter by category
async function filterByCategory(category) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  const data = await res.json();
  renderRecipes(data.meals);
}

// Search filter
searchBar.addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase();
  fetchRecipes(keyword);
});

// Initialize
fetchRecipes();
fetchCategories();
