import { Model, DataTypes, type InferAttributes } from 'sequelize'
import { sequelize } from '../utils/db.ts'

export class RecipeRelation extends Model<InferAttributes<RecipeRelation>> {
  declare id: number;
  declare recipe_id: number;
  declare ingredient_id: number;
}

RecipeRelation.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  recipe_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'recipes', key: 'id'},
    onDelete: 'CASCADE'
  },
  ingredient_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'ingredients', key: 'id'},
    onDelete: 'CASCADE'
  }
}, {
  sequelize,
  underscored: true,
  timestamps: false,
  modelName: 'reciperelation'
})