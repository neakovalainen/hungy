import { useEffect, useState } from "react"
import RecipeAddition from "../components/RecipeAddition"
import recipeService from "../services/recipeService"
import { type Recipe } from "../types"
import Dropdown from "../components/Dropdown"
import ErrorMessage from "../components/ErrorMessage"

const RecipePage = () => {
  const [showAddition, setShowAddition] = useState(false)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [alertDeleteState, setAlertDelete] = useState(false)
  const [editView, setEditView] = useState<boolean>(false)

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const fetched_recipes = await recipeService.getAll()
        setRecipes(fetched_recipes)
      } catch (error) {
        setErrorMessage('error fetching recipes')
        setTimeout(() => {
          setErrorMessage(null)
        }, 4000)
      }
    }
    fetchRecipes()
  }, [showAddition, alertDeleteState, setEditView, editView])


  const filterOutDeleted = () => {
    setAlertDelete(!alertDeleteState)
  }
  const leaveAdditionPage = () => {
    setShowAddition(false)
  }
  if (!showAddition) {
    return (
      <div id="recipepage">
        <h1>
          Saved Recipes
        </h1>
        <ErrorMessage message={errorMessage} />
        <button id="to_recipe_form" type="button" onClick={() => setShowAddition(true)}>
           + create new
        </button>
        <ul className="recipe_list">
          {recipes.map(recipe =>
            <li className="recipe_element" key={recipe.id}>
              <Dropdown recipe={recipe} alertDelete={filterOutDeleted} editView={editView} setEditView={setEditView}/>
            </li>
          )}
        </ul>
      </div>
    )
  } else {
    return (
      <div>
        <RecipeAddition alertChange={leaveAdditionPage}/>
      </div>
    )
  }
}
export default RecipePage
