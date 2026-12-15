import axios from 'axios'
import type { Recipe, NewRecipe, RecipeIngredients, NewRecipeIngredientRelation } from '../types'
const baseUrl = '/api/recipes'

import {getAuth} from './loginService'

const getAll = async () => {
  return await axios
    .get<Recipe[]>(baseUrl, getAuth())
    .then(response => response.data)  
}

const addNew = async (object: NewRecipe) => {
  return await axios
    .post<Recipe>(baseUrl, object, getAuth())
    .then(response => response.data)
}

const addRecipeIngredientRelation = async (object: NewRecipeIngredientRelation) => {
  return await axios
    .post<RecipeIngredients>('/api/recipes/relation', object)
    .then(response => response.data)
}

const remove = async ({deletingRecipe}:{deletingRecipe: Recipe}) => {
  return await axios
    .delete<Recipe>(`${baseUrl}/${deletingRecipe.id}`, getAuth())
}

export default {
  getAll,
  addNew,
  addRecipeIngredientRelation,
  remove
}