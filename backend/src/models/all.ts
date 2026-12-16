import { Ingredient } from './ingredientModel.ts'
import { User } from './userModel.ts'
import { Recipe } from './recipeModel.ts'
import { RecipeRelation } from './reciperelationModel.ts'

User.hasMany(Ingredient)
User.hasMany(Recipe)
Recipe.belongsTo(User)
Ingredient.belongsTo(User)
Recipe.belongsToMany(Ingredient, {
  through: RecipeRelation,
  foreignKey: 'recipe_id',
  otherKey: 'ingredient_id',
  onDelete: 'CASCADE'
})
Ingredient.belongsToMany(Recipe, {
  through: RecipeRelation,
  foreignKey: 'ingredient_id',
  otherKey: 'recipe_id',
  onDelete: 'CASCADE'
})

const sync = async () => {
  await User.sync()
  await Ingredient.sync()
  await Recipe.sync()
  await RecipeRelation.sync()
}

export default {
  Ingredient,
  User,
  Recipe,
  RecipeRelation,
  sync
}