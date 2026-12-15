import { useState } from "react"
import recipeService from "../services/recipeService"
import type { Recipe } from "../types"
import ErrorMessage from "./ErrorMessage"

const RecipeDetails = ({recipe}: {recipe: Recipe}) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const deleteRecipe = async (event: React.SyntheticEvent) => {
    event.preventDefault()
    if (window.confirm(`are you sure you want to delete ${recipe.name}?`)) {
      try {
        await recipeService.remove({ deletingRecipe: recipe})
      } catch {
        setErrorMessage(`Failed to delete ${recipe.name}`)
        setTimeout(() => {
          setErrorMessage(null)
        }, 4000)
      }
    }
  }
  return (
    <div id="recipedetails">
      <ErrorMessage message={errorMessage} />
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
      <button onClick={(event) => deleteRecipe(event)}>delete</button>
    </div>
  )
}

export default RecipeDetails