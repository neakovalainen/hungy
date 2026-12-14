import { Ingredient } from '../models/ingredientModel.ts'
import { type Request } from 'express'

const getIngredient = async (id: number | undefined) => {
  const ingredient = await Ingredient.findByPk(id)
  return ingredient
}
const getIngredients = async (id: number | undefined) => {
  const data = await Ingredient.findAll({
    where: {
      user_id: id
    }
})
  return data
}

const addIngredient = async (ingredient: Request["body"]) => {
  const added_ingredient = await Ingredient.create({
    ... ingredient
  })
  return added_ingredient
}

const deleteIngredient = async (id: number | undefined) => {
  await Ingredient.destroy({
    where: {
      id: id
    }
  })
}

export default {
  getIngredient,
  getIngredients,
  addIngredient,
  deleteIngredient
}