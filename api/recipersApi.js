import { RECIPES } from '../constants/recipes';
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function findRecipesByProducts(ids) {
  await delay(400);
  return RECIPES
    .map((r) => {
      const have = r.products.filter((p) => ids.includes(p));
      const missing = r.products.filter((p) => !ids.includes(p));
      return { ...r, have, missing, score: have.length / r.products.length };
    })
    .filter((r) => r.have.length > 0)
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length);
}

export async function getRecipeById(id) {
  await delay(200);
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) throw new Error('Рецепт не найден');
  return recipe;
}