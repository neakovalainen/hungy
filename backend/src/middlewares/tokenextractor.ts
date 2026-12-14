import { type Request, type Response, type NextFunction } from "express"

const extractToken = (request: Request, _response: Response, next: NextFunction) => {
  const authorization = request.get('authorization')
  console.log('in backend the auth:', authorization)
  if ( authorization && authorization.startsWith('Bearer ')) {
    request.token = authorization.replace('Bearer ', '')
  } else {
    request.token = undefined
  }
  next()
  return
}

export default extractToken