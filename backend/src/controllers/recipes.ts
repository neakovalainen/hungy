import express, {type Request, type Response} from 'express'
import jwt from 'jsonwebtoken'
import userService from '../db_services/userService.ts'
import type { extendedJwtPayload } from '../types.ts'
import recipeService from '../db_services/recipeService.ts'

const recipeRouter = express.Router()

const extractToken = (request: Request) => {
  const authorization = request.get('authorization')
  if ( authorization && authorization.startsWith('Bearer ')) {
    return authorization.replace('Bearer ', '')
  }
  return ''
}

recipeRouter.get('/', async (request, response) => {
  if (!process.env.SECRET) {
    return response.status(400)
  }
  const token = jwt.verify(extractToken(request), process.env.SECRET) as extendedJwtPayload
  console.log('token accepted', token)
  if (!token.id) {
    return response.status(401).json({ error: 'invalid token....'})
  }

  const user = await userService.getUser(token.id)
  if (!user) {
    return response.status(401).json({ error: 'user not found' })
  }  
  const data = await recipeService.getRecipes(user.id)
  return response.json(data)
})


recipeRouter.post('/', async (request: Request, response: Response) => {
  console.log('at reciperouter post')
  if (!process.env.SECRET) {
    return response.status(400)
  }

  const token = jwt.verify(extractToken(request), process.env.SECRET) as extendedJwtPayload
  console.log('token recipe paikassa', token)
  if (!token.id) {
    return response.status(401).json({ error: 'invalid token....'})
  }

  const user = await userService.getUser(token.id)
  if (!user) {
    return response.status(401).json({ error: 'user not found' })
  }

  const recipe = {
    name: request.body.name,
    instructions: request.body.instructions,
    user_id: user.id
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

recipeRouter.post('/relation', async (request: Request, response: Response) => {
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