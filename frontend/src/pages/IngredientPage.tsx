import { useEffect, useState } from 'react'
import type { Ingredient } from '../types'
import ingredientService from '../services/ingredientService'
import ErrorMessage from '../components/ErrorMessage'

const IngredientPage = ({ loggedIn }: {loggedIn: boolean}) => {
  const [newIngredient, setNewIngredient] = useState('')
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        const originalIngredients = await ingredientService.getAll()
        setIngredients(originalIngredients)
      } catch (error) {
        setErrorMessage('error fetching ingredients')
        setTimeout(() => {
          setErrorMessage(null)
        }, 4000)
      }
    }
    fetchIngredients()
  }, [loggedIn])

  const addIngredient = async (event: React.SyntheticEvent) => {
    event.preventDefault()
    try {
      const added = await ingredientService.addNew({ name: newIngredient })
      setIngredients(ingredients.concat(added))
      setNewIngredient('')
    } catch (error) {
      setErrorMessage('error occurred when adding a new ingredient')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    }
  }
  return (
    <div className='ingredientdiv'>
      <ErrorMessage message={errorMessage} />
        <p id='newingredientparagraph'>Add new ingredient:</p>
        <form onSubmit={addIngredient}>
          <label>
            <input
              type='text'
              value={newIngredient}
              onChange={(event) => setNewIngredient(event.target.value)} 
            />
          </label>
          <button type='submit'>add</button>
        </form>
        <ul>
          {ingredients.map(ingredient =>
            <li className="ingredient" key={ingredient.id}>{ingredient.name}</li>
          )}
        </ul>
      <div>
        <img className="fridge" src="../designs/closedfridge.png"></img>
      </div>
    </div>
  )
}

export default IngredientPage