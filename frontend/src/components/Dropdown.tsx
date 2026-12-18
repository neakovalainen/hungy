import { useState } from "react"
import RecipeDetails from "./RecipeDetails"
import type { Recipe } from "../types"

const Dropdown = ({ recipe, alertDelete, editView, setEditView }:
 {recipe: Recipe; 
  alertDelete: () => void; 
  editView: boolean
  setEditView: (editView: boolean) => void}) => {
  const [open, setOpen] = useState(false)
  
  const Open = () => {
    setOpen(!open)
  }

  return (
    <div>
      <div id="recipebutton_placement">
        <h3>{recipe.name}</h3>
        {open ? 
          <button className="recipe_button" onClick={Open}>less</button>
        :
          <button className="recipe_button" onClick={Open}>details</button>
        }
      </div>
      {open ? (
        <RecipeDetails recipe={recipe} alertDelete={alertDelete} editView={editView} setEditView={setEditView}/>
      ) : null}
    </div>
  )
}

export default Dropdown