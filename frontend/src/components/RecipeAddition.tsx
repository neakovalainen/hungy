import { useState } from "react"
import ingredientService from "../services/ingredientService"
import recipeService from "../services/recipeService"
import { type NewIngredient, type NewRecipe, type NewRecipeIngredientRelation, type Recipe } from "../types"
import ErrorMessage from "./ErrorMessage"

const RecipeAddition = ({alertChange}: {alertChange: () => void}) => {
  const [recipeName, setRecipeName] = useState('')
  const [recipeIngredients, setRecipeIngredients] = useState<NewIngredient[]>([])
  const [currentIngredient, setCurrentIngredient] = useState('')
  const [recipeInstructions, setRecipeInstructions] = useState('')
  const [recipeState, setRecipeState] = useState('name')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const saveName = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      setRecipeName(event.currentTarget.value)
      setRecipeState('ingredients')
    }
  }
  const handleIngredientAddition = (event: React.SyntheticEvent) => {
    event.preventDefault()
    setRecipeIngredients((prev) => [...prev, { name: currentIngredient }])
    setCurrentIngredient('')
  }

  const saveRecipe = async (event: React.SyntheticEvent) => {
    event.preventDefault()
    let alreadyExists: boolean = false
    let worked = true
    const recipe: NewRecipe = {
      name: recipeName,
      instructions: recipeInstructions
    }
    let recipe_to_add: Recipe = {
      id: 0,
      name: '',
      instructions: '',
      user_id: 0
    }
    const added_ingredient_ids: number[] = []
    const already_added = await ingredientService.getAll() // get all ingredients to check what has to be added

    if (already_added.length === 0) { // this happens only if there are no previous ingredients added
      for (let i = 0; i < recipeIngredients.length; i++) {
        try {
          const added = await ingredientService.addNew(recipeIngredients[i]) // add all ingredients given in a recipe
          added_ingredient_ids.push(added.id)
        } catch (error) {
          worked = false
          setErrorMessage('error adding ingredient')
          setTimeout(() => {
            setErrorMessage(null)
          }, 4000)
        }
      }
    } else {
      // check whether they have been added before or not
      for (let i = 0; i < recipeIngredients.length; i++) {
        for (let j = 0; j < already_added.length; j++) {
          // breaks the inner loop to check whether the next ingredient to be added
          // already exists or not
          if (already_added[j].name === recipeIngredients[i].name) {
            alreadyExists = true
            added_ingredient_ids.push(already_added[j].id)
            break
          }
        }
        if (!alreadyExists) {
          try {
            const added = await ingredientService.addNew(recipeIngredients[i])
            added_ingredient_ids.push(added.id)
          } catch (error) {
            worked = false
            setErrorMessage('error adding ingredient')
            setTimeout(() => {
              setErrorMessage(null)
            }, 4000)
          }
        }
      }
    }

    try {
      recipe_to_add = await recipeService.addNew(recipe)
    } catch (error) {
      worked = false
      setErrorMessage('Failed to add the recipe')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    }
    if (worked) {
      for (let i = 0; i < added_ingredient_ids.length; i++) {
        const relation: NewRecipeIngredientRelation = {
          recipe_id: recipe_to_add.id,
          ingredient_id: added_ingredient_ids[i],
        }
        try {
          await recipeService.addRecipeIngredientRelation(relation)
        } catch (error) {
          setErrorMessage('Server error, please try again')
          setTimeout(() => {
            setErrorMessage(null)
          }, 4000)
          console.error('error adding relation', error)
        }
      }
      alertChange()
    }
  }

  if (recipeState === 'name') {
    return (
    <div className="ingredientdiv">
      <button onClick={() => alertChange()}>back to recipes</button>
      <h1>Create a new recipe~~</h1>
      <p>What is the name of the recipe? (˶ᵔ ᵕ ᵔ˶)</p>
        <form>
          <label>
            <input
              id="name_input"
              type='text'
              placeholder="carrot cake"
              value={recipeName}
              onKeyDown={saveName}
              onChange={(event) => setRecipeName(event.target.value)}
            />
          </label>
        </form>
        <button type="button" onClick={() => setRecipeState('ingredients')}>
          ingredients
        </button>
      <img className="book" src="../designs/bookclosed.png"></img>
    </div>
  )}

  if (recipeState === 'ingredients' ) {
    return (
    <div className="ingredientdiv">
      <button onClick={() => alertChange()}>back to recipes</button>
      <h1>Save a new recipe~~</h1>
      <p>Add ingredients one by one ദ്ദി◝ ⩊ ◜.ᐟ</p>
        <form onSubmit={handleIngredientAddition}>
          <label>
            <input
              type='text'
              placeholder="cinnamon"
              value={currentIngredient}
              onChange={(event) => setCurrentIngredient(event.target.value)} 
            />
          </label>
          <button id="ingredient_button" type='submit'>✚</button>
        </form>
        <ul>
          {recipeIngredients.map(ingredient =>
            <li className="ingredient" key={ingredient.name}>{ingredient.name}</li>
          )}
        </ul>
        <button type="button" onClick={() => setRecipeState('name')}>
          back
        </button>
        <button type="button" onClick={() => setRecipeState('instructions')}>
          instructions
        </button>
      <img className="book" src="../designs/bookopen.png"></img>
    </div>
    )}

  if (recipeState === 'instructions') {
    return (
    <div className="ingredientdiv">
      <button onClick={() => alertChange()}>back to recipes</button>
      <h1>Save a new recipe~~</h1>
      <p>Please write clear instructions for your recipe!</p>
      <ErrorMessage message={errorMessage} />
      <form onSubmit={saveRecipe}>
        <label>
          <textarea
            className="recipe_textarea"
            placeholder="1. You need to start by preparing the blended carrots. This way they ... &#10;2. Meanwhile mix all the dry ingredients including ..."
            value={recipeInstructions}
            onChange={(event) => setRecipeInstructions(event.target.value)} 
          />
        </label>
        <button type='submit'>save recipe</button>
      </form>
      <button type="button" onClick={() => setRecipeState('ingredients')}>
        edit ingredients
      </button>
      <img className="book" src="../designs/bookopen.png"></img>
    </div>
  )}
}
export default RecipeAddition