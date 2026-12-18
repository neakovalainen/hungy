import { useEffect, useState } from "react"
import recipeService from "../services/recipeService"
import type { Recipe } from "../types"
import ErrorMessage from "./ErrorMessage"
import InstructionText from "./InstructionText"
import InstructionEdit from "./InstructionEdit"

const RecipeDetails = ({recipe, alertDelete, editView, setEditView}:
  {recipe: Recipe;
   alertDelete: () => void; 
   editView: boolean;
   setEditView: (editView: boolean) => void}) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [recipeIngredients, setRecipeIngredients] = useState<string[]>([])

  useEffect(() => {
    const fetchRecipeIngredients = async () => {
      try {
        const recipes = await recipeService.getIngredients(recipe)
        const names = recipes.ingredients.map((ingredient: { name: string }) => 
          ingredient.name
        )
        setRecipeIngredients(names)
      } catch {
        setErrorMessage(`Failed to fetch ingredients for ${recipe.name}`)
        setTimeout(() => {
          setErrorMessage(null)
        }, 4000)  
      }
    }
    fetchRecipeIngredients()
  }, [recipe.instructions])
  const deleteRecipe = async (event: React.SyntheticEvent) => {
    event.preventDefault()
    if (window.confirm(`are you sure you want to delete ${recipe.name}?`)) {
      try {
        await recipeService.remove({ deletingRecipe: recipe})
        alertDelete()
      } catch {
        setErrorMessage(`Failed to delete ${recipe.name}`)
        setTimeout(() => {
          setErrorMessage(null)
        }, 4000)
      }
    }
  }
  const edit = () => {
    setEditView(!editView)
  }

  return (
    <div id="recipedetails">
      <ErrorMessage message={errorMessage} />
      <div id="recipedetail_ingredients">
        <h3 className="recipedetail_header">Ingredients</h3>
        <ul id="recipe_ingredientlist">
          {recipeIngredients.map((ingredient, index) => 
            <li key={ingredient + '-' + index}>
              {ingredient}
            </li>
          )}
        </ul>
      </div>
      <div id="recipedetail_instructions">
        <h3 className="recipedetail_header">Instructions</h3>
        {editView
        ? <InstructionEdit recipe={recipe} setEditView={setEditView}/>
        : <InstructionText instructions={recipe.instructions} />
        }
        <button onClick={edit}>
        {editView
        ? <p className="instruction_edit">discard changes</p>
        : <p className="instruction_edit">edit</p>
        }
        </button>
      </div>
      <button onClick={(event) => deleteRecipe(event)}>delete</button>
    </div>
  )
}

export default RecipeDetails