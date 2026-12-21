import { RECIPES } from '../constants/recipes';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findRecipesByProducts(ids) {
  await delay(450);
  return RECIPES.map((recipe) => {
    const have = recipe.products.filter((p) => ids.includes(p));
    const missing = recipe.products.filter((p) => !ids.includes(p));
    return { ...recipe, have, missing, score: have.length / recipe.products.length };
  })
    .filter((recipe) => recipe.have.length > 0)
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length);
}

export async function getRecipeById(id) {
  await delay(250);
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) throw new Error('Рецепт не найден');
  return recipe;
}
