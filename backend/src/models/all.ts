import { Ingredient } from './ingredientModel.ts'
import { User } from './userModel.ts'
import { Recipe } from './recipeModel.ts'
import { RecipeRelation } from './reciperelationModel.ts'

Ingredient.sync()
User.sync()
Recipe.sync()
RecipeRelation.sync()
export default {
  Ingredient,
  User,
  Recipe,
  RecipeRelation
}