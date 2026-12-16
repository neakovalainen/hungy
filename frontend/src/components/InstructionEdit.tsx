import type { Recipe } from "../types"

const InstructionEdit = ({recipe}: {recipe: Recipe}) => {
  return (
    <div>
      <input
        id="instruction_edit_textarea" 
        type="textarea"
        defaultValue={recipe.instructions}>
      </input>
    </div>
  )
}

export default InstructionEdit