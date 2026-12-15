import { Recipe } from '../models/recipeModel.ts'
import { RecipeRelation } from '../models/reciperelationModel.ts'
import { type Request } from 'express'

const getRecipes = async (id: number | undefined) => {
  const data = await Recipe.findAll({
    where: {
      user_id: id
    }
  })
  return data
}

const addRecipe = async (recipe: Request["body"]) => {
  const added_recipe = await Recipe.create({
    ... recipe
  })
  return added_recipe
}

const deleteRecipe = async (id: number | undefined) => {
  await Recipe.destroy({
    where: {
      id: id
    }
  })
}

const addRelation = async (relation: Request["body"]) => {
  const added_relation = await RecipeRelation.create({
    ...relation
  })
  return added_relation
}

const deleteRelation = async (id: number | undefined) => {
  await RecipeRelation.destroy({
    where: {
      recipe_id: id
    }
  })
}

export default {
  getRecipes,
  addRecipe,
  deleteRecipe,
  addRelation,
  deleteRelation
}