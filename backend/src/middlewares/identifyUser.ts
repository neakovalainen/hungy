import { type Request, type Response, type NextFunction } from "express"
import jwt from 'jsonwebtoken'
import userService from '../db_services/userService.ts'
import type { extendedJwtPayload } from '../types.ts'

const identifyUser = async (request: Request, response: Response, next: NextFunction) => {
  if (!process.env.SECRET) {
    return response.status(400)
  }
  if (!request.token) {
    return response.status(400)
  }
  if (request.token) {
    const token = jwt.verify(request.token, process.env.SECRET) as unknown as extendedJwtPayload
    console.log('token accepted', token)
    if (!token.id) {
      return response.status(401).json({ error: 'invalid token....'})
    }
    try {
      const user = await userService.getUser(token.id)
      if (user) {
        request.user = user
        next()
      }
    } catch (error) {
      return response.status(401).json({ error: 'user not found' })
    }
  } else {
    request.user = undefined
  }
  return
}

export default identifyUser