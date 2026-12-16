import express from 'express'
import ingredientRouter from './controllers/ingredients.ts'
import userRouter from './controllers/users.ts'
import loginRouter from './controllers/login.ts'
import recipeRouter from './controllers/recipes.ts'

import path from 'path'
import models from './models/all.ts'
import { createRequire } from 'module'
import { startDatabase } from './utils/db.ts'
import identifyUser from './middlewares/identifyUser.ts'
import extractToken from './middlewares/tokenextractor.ts'

const require = createRequire(import.meta.url)

require('dotenv').config()
const PORT = 3001

const app = express()
app.use(express.json())
app.use(express.static('dist'))
app.use('/api/users', userRouter)
app.use('/api/login', loginRouter)
app.use(extractToken)
app.use(identifyUser)
app.use('/api/ingredients', ingredientRouter)
app.use('/api/recipes', recipeRouter)
app.get('/ping', (_request, response) => {
  console.log('pingeddd')
  response.send('pongsis')
})

app.get('/{*_}', (_request, response) => {
  console.log(_request.params, { depth: null })
  response.sendFile(path.resolve('dist', 'index.html'))
})

const start = async () => {
  await startDatabase()
  models.sync()
  app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
  })
}

start()