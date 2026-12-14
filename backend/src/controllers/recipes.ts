import express, {type Request, type Response} from 'express'
import jwt from 'jsonwebtoken'
import userService from '../db_services/userService.ts'
import type { extendedJwtPayload } from '../types.ts'
import recipeService from '../db_services/recipeService.ts'
import identifyUser from '../middlewares/identifyUser.ts'

const recipeRouter = express.Router()

recipeRouter.get('/', identifyUser, async (request, response) => {
  if (!request.user) {
    return response.status(400).json({ error: 'user not found'})
  }
  const data = await recipeService.getRecipes(request.user.id)
  return response.json(data)
})


recipeRouter.post('/', identifyUser, async (request: Request, response: Response) => {
  if (!request.user) {
    return response.status(401).json({ error: 'unauthorized'})
  }
  const recipe = {
    name: request.body.name,
    instructions: request.body.instructions,
    user_id: request.user.id
  }

  try {
    const data = await recipeService.addRecipe(recipe)
    console.log('added recipe!!!! succesfully??')
    console.log('data', data)
    return response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
})

recipeRouter.post('/relation', identifyUser, async (request: Request, response: Response) => {
  if (!request.user) {
    return response.status(401).json({ error: 'unauthorized'})
  }
  console.log('came to relation part of router!')
  const relation = {
    recipe_id: request.body.recipe_id,
    ingredient_id: request.body.ingredient_id
  }
  try {
    const data = await recipeService.addRelation(relation)
    console.log('added relation maaaybe successfully??')
    return response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
})


export default recipeRouter