import express, {type Request, type Response} from 'express'
import ingredientService from '../db_services/ingredientService.ts'
import identifyUser from '../middlewares/identifyUser.ts'

const ingredientRouter = express.Router()

ingredientRouter.get('/:id', identifyUser, async (request: Request, response: Response) => {
  const id = request.params.id as unknown as number | undefined
  const data = await ingredientService.getIngredient(id)
  if (data) {
    response.json(data)
  } else {
    response.status(404).end()
  }
})

ingredientRouter.get('/', identifyUser, async (request: Request, response: Response) => {
  if (!request.user) {
    return response.status(400).json({ error: 'user not found'})
  }
  const data = await ingredientService.getIngredients(request.user.id)
  return response.json(data)
})

ingredientRouter.post('/', identifyUser, async (request: Request, response: Response) => {
  if (!request.user) {
    return response.status(400).json({ error: 'user not found'})
  }
  const ingredient = {
    name: request.body.name,
    user_id: request.user.id,
  }
  try {
    const data = await ingredientService.addIngredient(ingredient)
    return response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
})

ingredientRouter.delete('/:id', identifyUser, async (request: Request, response: Response) => {
  const id = request.params.id as unknown as number | undefined
  await ingredientService.deleteIngredient(id)
  return response.status(204).end()
})

export default ingredientRouter