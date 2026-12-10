import { useEffect, useState } from "react"
import RecipeAddition from "../components/RecipeAddition"
import recipeService from "../services/recipeService"
import { type Recipe } from "../types"

const RecipePage = ({ loggedIn }: {loggedIn: boolean}) => {
  const [showAddition, setShowAddition] = useState(false)
  const [recipes, setRecipes] = useState<Recipe[]>([])

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const fetched_recipes = await recipeService.getAll()
        setRecipes(fetched_recipes)
      } catch (error) {
        console.error('error fetching ingredients', error)
      }
    }
    fetchRecipes()
  }, [loggedIn])

  if (!showAddition) {
    return (
      <div>
        <button type="button" onClick={() => setShowAddition(true)}>
           add a new recipe!
        </button>
        <ul>
          {recipes.map(recipe =>
            <li key={recipe.id}>{recipe.name}</li>
          )}
        </ul>
      </div>
    )
  } else {
    return (
      <div>
        <RecipeAddition />
      </div>
    )
  }
}
export default RecipePage
