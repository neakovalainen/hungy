import axios from 'axios'
import { type Recipe, type NewRecipe, type RecipeIngredients, type NewRecipeIngredientRelation } from '../types'
const baseUrl = '/api/recipes'

import {getAuth} from './loginService'

const getAll = async () => {
  return await axios
    .get<Recipe[]>(baseUrl, getAuth())
    .then(response => response.data)  
}

const getIngredients = async (recipe: Recipe) => {
  return await axios
    .post(`${baseUrl}/${recipe.id}/ingredients`, recipe, getAuth())
    .then(response => response.data)
}

const addNew = async (object: NewRecipe) => {
  return await axios
    .post<Recipe>(baseUrl, object, getAuth())
    .then(response => response.data)
}

const addRecipeIngredientRelation = async (object: NewRecipeIngredientRelation) => {
  return await axios
    .post<RecipeIngredients>('/api/recipes/relation', object, getAuth())
    .then(response => response.data)
}

const remove = async ({deletingRecipe}:{deletingRecipe: Recipe}) => {
  return await axios
    .delete<Recipe>(`${baseUrl}/${deletingRecipe.id}`, getAuth())
}

const update = async (recipe: Recipe) => {
  return await axios
    .put(`${baseUrl}/${recipe.id}`, recipe, getAuth())
    .then(response => response.data)
}

export default {
  getAll,
  getIngredients,
  addNew,
  addRecipeIngredientRelation,
  remove,
  update

}