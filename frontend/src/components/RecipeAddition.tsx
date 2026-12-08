import { useState } from "react"
import ingredientService from "../services/ingredientService"
import recipeService from "../services/recipeService"
import { type NewIngredient, type NewRecipe, type NewRecipeIngredientRelation } from "../types"

const RecipeAddition = () => {
  const [recipeName, setRecipeName] = useState('')
  const [recipeIngredients, setRecipeIngredients] = useState<NewIngredient[]>([])
  const [currentIngredient, setCurrentIngredient] = useState('')
  const [recipeInstructions, setRecipeInstructions] = useState('')
  const [addedIngredients, setAddedIngredients] = useState(false)
  const [nameState, setNameState] = useState(false)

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
    const added_ingredient_ids: number[] = []
    const already_added = await ingredientService.getAll() // get all ingredients to check what has to be added

    console.log('already added', already_added)
    if (already_added.length === 0) { // this happens only if there are no previous ingredients added
      console.log('came to for loop', already_added)
      for (let i = 0; i <= recipeIngredients.length; i++) {
        try {
          const added = await ingredientService.addNew(recipeIngredients[i]) // add all ingredients given in a recipe
          console.log('to be added to list', added.id)
          added_ingredient_ids.push(added.id)
          console.log('updated', added_ingredient_ids)
        } catch (error) {
          worked = false
          console.error('error adding ingredient', error)
        }
      }
    } else { 
      // this happens in most cases
      // loop through all ingredients added to the recipe and check
      // whether they have been added before or not
      for (let i = 0; i < recipeIngredients.length; i++) {
        for (let j = 0; j < already_added.length; j++) {
          // breaks the inner loop to check whether the next ingredient to be added
          // already exists or not
          if (already_added[j].name === recipeIngredients[i].name) {
            alreadyExists = true
            added_ingredient_ids.push(already_added[j].id)
            console.log('to be added to list from already added', already_added[j].id)
            break
          }
        }
        // if the ingredient has not been added before, add it
        // so that user doesn't have to add it manually in the future
        if (!alreadyExists) {
          try {
            const added = await ingredientService.addNew(recipeIngredients[i])
            console.log('added ingredients: ', added)
            console.log('to be added to list from not existing', added.id)
            added_ingredient_ids.push(added.id)
            console.log('added t the list actually?', added_ingredient_ids)
          } catch (error) {
            worked = false
            console.error('error adding ingredient', error)
          }
        }
      }
    }
    try {
      console.log('ingredientsss', added_ingredient_ids)
      const recipe_to_add = await recipeService.addNew(recipe)
      console.log('recipe to add, added?', recipe_to_add)
      if (worked) {
        for (let i = 0; i <= added_ingredient_ids.length; i++) {
          const relation: NewRecipeIngredientRelation = {
            recipe_id: recipe_to_add.id,
            ingredient_id: added_ingredient_ids[i],
          }
          console.log('relation', relation)
          try {
            const added_relation = await recipeService.addRecipeIngredientRelation(relation)
            console.log(added_relation)
          } catch (error) {
            console.error('error adding relation', error)
          }
        }
      }
    } catch (error) {
        console.error('error adding recipe', error)
    }
  }

  if (!nameState) {
    return (
    <div className="ingredientdiv">
      <h1>Save a new recipe~~</h1>
      <p>What is the name of the recipe? (˶ᵔ ᵕ ᵔ˶)</p>
        <form>
          <label>
            <input
              type='text'
              placeholder="carrot cake"
              value={recipeName}
              onChange={(event) => setRecipeName(event.target.value)} 
            />
          </label>
        </form>
        <button type="button" onClick={() => setNameState(true)}>edit ingredients</button>
      <img className="book" src="../designs/bookclosed.png"></img>
    </div>
  )}
  if (!addedIngredients && nameState) {
    return (
    <div className="ingredientdiv">
      <h1>Save a new recipe~~</h1>
      <p>Add ingredients one by one:</p>
        <form onSubmit={handleIngredientAddition}>
          <label>
            <input
              type='text'
              placeholder="cinnamon"
              value={currentIngredient}
              onChange={(event) => setCurrentIngredient(event.target.value)} 
            />
          </label>
          <button type='submit'>add</button>
        </form>
        <ul>
          {recipeIngredients.map(ingredient =>
            <li className="ingredient" key={ingredient.name}>{ingredient.name}</li>
          )}
        </ul>
        <button type="button" onClick={() => setNameState(false)}>edit name</button>
        <button type="button" onClick={() => setAddedIngredients(true)}>edit instructions</button>
      <img className="book" src="../designs/bookopen.png"></img>
    </div>
    )}
  if (addedIngredients && nameState) {
    return (
    <div className="ingredientdiv">
      <h1>Save a new recipe~~</h1>
      <p>Please write clear instructions for your recipe!</p>
      <form onSubmit={saveRecipe}>
        <label>
          <textarea
            className="recipe_textarea"
            placeholder="1. You need to start by preparing the blended carrots. This way they ... &#10;2. Meanwhile mix all the dry ingredients including ..."
            value={recipeInstructions}
            onChange={(event) => setRecipeInstructions(event.target.value)} 
          />
        </label>
        <button type='submit'>add</button>
      </form>
      <button type="button" onClick={() => setAddedIngredients(false)}>edit ingredients</button>
      <img className="book" src="../designs/bookopen.png"></img>
    </div>
  )}
}
export default RecipeAddition