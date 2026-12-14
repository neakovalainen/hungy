import { useEffect, useState } from "react"
import RecipeAddition from "../components/RecipeAddition"
import recipeService from "../services/recipeService"
import { type Recipe } from "../types"
import Dropdown from "../components/Dropdown"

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
  }, [showAddition])

  const leaveAdditionPage = () => {
    setShowAddition(false)
  }
  if (!showAddition) {
    return (
      <div id="recipepage">
        <h1>
          Saved Recipes
        </h1>
        <button type="button" onClick={() => setShowAddition(true)}>
           add a new recipe!
        </button>
        <ul className="recipe_list">
          {recipes.map(recipe =>
            <li className="recipe_element" key={recipe.id}>
              {recipe.name}
              <Dropdown recipe={recipe}/>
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
