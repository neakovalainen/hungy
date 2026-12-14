import type { Recipe } from "../types"

const RecipeDetails = ({recipe}: {recipe: Recipe}) => {
  console.log(recipe)
  return (
    <div id="recipedetails">
      <div id="recipedetail_ingredients">
        <h3 className="recipedetail_header">Ingredients</h3>
        <ul id="recipe_ingredientlist">
          <li>cinnamon</li>
          <li>cardamom</li>
          <li>flour</li>
          <li>cinnamon</li>
          <li>cardamom</li>
          <li>flour</li>
        </ul>
      </div>
      <div id="recipedetail_instructions">
        <h3 className="recipedetail_header">Instructions</h3>
        {
          recipe.instructions.split("\n").map((line, index) => {
            return <p id="instructionfont" key={'instruction-' + recipe.id + '-' + index}>{line} <br/><br></br></p>
          })
        }
      </div>
    </div>
  )
}

export default RecipeDetails