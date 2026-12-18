import { useState } from "react"
import type { Recipe } from "../types"
import recipeService from "../services/recipeService"
import ErrorMessage from "./ErrorMessage"

const InstructionEdit = ({recipe, setEditView}: {recipe: Recipe, setEditView: (editView: boolean) => void}) => {
  const [updatedInstruction, setUpdatedInstruction] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const saveChanges = async () => {
    console.log('was this function called?')
    try {
      const to_update = {
        id: recipe.id,
        name: recipe.name,
        instructions: updatedInstruction,
        user_id: recipe.user_id
      }
      await recipeService.update(to_update)
      setEditView(false)
    } catch {
      setErrorMessage('Failed to edit instructions.')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    }
  }

  return (
    <div>
      <ErrorMessage message={errorMessage}/>
      <textarea
        id="instruction_edit_textarea"
        defaultValue={recipe.instructions}
        onChange={(event) => setUpdatedInstruction(event.target.value)}
      >
      </textarea>
      <button
        onClick={saveChanges}
      >
        save changes
      </button>
    </div>
  )
}

export default InstructionEdit