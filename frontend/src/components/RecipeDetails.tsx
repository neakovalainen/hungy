import type { Recipe } from "../types"

const RecipeDetails = ({recipe}: {recipe: Recipe}) => {
  console.log(recipe)
  return (
    <div>
      <div>
        <h3 className="recipedetail_header">Ingredients</h3>
        <ul>
          <li>cinnamon</li>
          <li>cardamom</li>
          <li>flour</li>
          <li>cinnamon</li>
          <li>cardamom</li>
          <li>flour</li>
        </ul>
      </div>
      <div>
        <h3 className="recipedetail_header">Instructions</h3>
        {
          recipe.instructions.split("\n").map((line, index) => {
            return <p key={'instruction-' + recipe.id + '-' + index}>{line}</p>
          })
        }
      </div>
    </div>
  )
}

export default RecipeDetails