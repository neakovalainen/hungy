import express, {type Request, type Response} from 'express'
import bcrypt from 'bcrypt'
import userService from '../db_services/userService.ts'
import { type UserType } from '../types.ts'

const userRouter = express.Router()

userRouter.get('/', async (_request: Request, response: Response) => {
  const users = await userService.getUsers()
  return response.json(users)
})

userRouter.get('/:id', async (request: Request, response: Response) => {
  const id = request.params.id as unknown as number | undefined
  const data = await userService.getUser(id)
  if (data) {
    response.json(data)
  } else {
    response.status(404).end()
  }
})

userRouter.post('/', async (request: Request, response: Response) => {
  if (request.body.password.length < 7) {
    return response.status(400).json({ error: 'password too short' } )
  }
  const hashedPassword = await bcrypt.hash(request.body.password, 10)
  const username_availability = await userService.getUserByUsername(request.body.username)
  console.log('username_availability', username_availability)
  if (username_availability) {
    return response.status(400).json({ error: 'username already taken' })
  }
  const user: UserType = {
      id: request.body.id,
      username: request.body.username,
      password_hash: hashedPassword
  }
  try {
    const data = await userService.addUser(user)
    response.json(data)
  } catch (error) {
    return response.status(400).json({ error })
  }
  return
})

export default userRouter