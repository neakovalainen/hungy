import { useState } from "react"
import RecipeDetails from "./RecipeDetails"
import type { Recipe } from "../types"

const Dropdown = ({ recipe }: {recipe: Recipe}) => {
  const [open, setOpen] = useState(false)
  
  const Open = () => {
    setOpen(!open)
  }

  return (
    <div>
      {open ? 
        <button className="recipe_button" onClick={Open}>less</button>
      :
        <button className="recipe_button" onClick={Open}>details</button>
      }
      {open ? (
        <RecipeDetails recipe={recipe}/>
      ) : null}
    </div>
  )
}

export default Dropdown