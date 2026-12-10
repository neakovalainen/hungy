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

const addRelation = async (relation: Request["body"]) => {
  const added_relation = await RecipeRelation.create({
    ...relation
  })
  return added_relation
}

export default {
  getRecipes,
  addRecipe,
  addRelation
}