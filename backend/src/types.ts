import type { JwtPayload } from "jsonwebtoken"

export interface extendedJwtPayload extends JwtPayload {
  id: number
}
export interface UserType {
  id: number,
  username: string,
  password_hash: string,
}

export type NewUser = Omit<UserType, 'id'>

declare global {
  namespace Express {
    interface Request {
      token?: string | undefined,
      user?: UserType | undefined
    }
  }
}