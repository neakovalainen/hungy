import express, { type Request, type Response} from 'express'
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

recipeRouter.post('/:id/ingredients', identifyUser, async (request: Request, response: Response) => {
  if (!request.user) {
    return response.status(400).json({ error: 'user not found'})
  }
  const data = await recipeService.getRecipeIngredients(request.body)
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
    return response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
})

recipeRouter.delete('/:id', identifyUser, async (request: Request, response: Response) => {
  const id = request.params.id as unknown as number | undefined
  await recipeService.deleteRecipe(id)
  await recipeService.deleteRelation(id)
  return response.status(204).end()
})


recipeRouter.post('/relation', identifyUser, async (request: Request, response: Response) => {
  console.log('came to relation backend')
  if (!request.user) {
    return response.status(401).json({ error: 'unauthorized'})
  }
  const relation = {
    recipe_id: request.body.recipe_id,
    ingredient_id: request.body.ingredient_id
  }
  try {
    const data = await recipeService.addRelation(relation)
    return response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
})

recipeRouter.put('/:id', identifyUser, async (request: Request, response: Response) => {
  console.log('did it like come to here at all?')
  if (!request.user) {
    return response.status(401).json({ error: 'unauthorized'})
  }
  console.log('came to backend,', request.body)
  try {
    const data = await recipeService.updateRecipe(request.body)
    return response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
})


export default recipeRouter