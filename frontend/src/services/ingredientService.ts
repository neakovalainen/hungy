import axios from 'axios'
import type { Ingredient, NewIngredient } from '../types'
const baseUrl = '/api/ingredients'
import {getAuth} from './loginService'

const getAll = async () => {
  console.log('curr_user', getAuth())
  return await axios
    .get<Ingredient[]>(baseUrl, getAuth())
    .then(response => response.data)
}

const addNew = async (object: NewIngredient) => {
  return await axios
    .post<Ingredient>(baseUrl, object, getAuth())
    .then(response => response.data)
}

const remove = async ({deletingIngredient}: {deletingIngredient: Ingredient}) => {
  return await axios
    .delete<Ingredient>(`${baseUrl}/${deletingIngredient.id}`, getAuth())
}

const edit = async (alteredIngredient: Ingredient) => {
  return await axios
    .put(`${baseUrl}/${alteredIngredient.id}`, alteredIngredient)
}

export default {
  getAll,
  addNew,
  remove,
  edit
}