import { useState } from "react"
import loginService from "../services/loginService"
import type { NewUser } from "../types"
import { useNavigate } from "react-router-dom"
import ErrorMessage from "../components/ErrorMessage"

const LogInPage = ({ setLoggedIn }: { setLoggedIn:(value: boolean) => void }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const navigate = useNavigate()

  const logIn = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const userToLogin: NewUser = {
      username: username,
      password: password,
    }
    try {
      const user = await loginService.login(userToLogin)
      window.localStorage.setItem(
        'loggedhungyUser', JSON.stringify(user.username)
      )
      loginService.setToken(user.token)
      setLoggedIn(true)
      navigate('/')
    } catch (error) {
      setErrorMessage('Invalid username or password')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    }
  }
  
  return (
    <div className="centerdiv">
      <h1>Welcome! <br/> Please log in below</h1>
      <ErrorMessage message={errorMessage}/>
      <form onSubmit={logIn}>
        <div>
        <label className="inputlabel">
          username
          <br/>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>
        </div>
        <br/>
        <label className="inputlabel">
          password
          <br/>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <div>
        <button type="submit">log in</button>
        </div>
      </form>
      <br/>
      <p>Don't have an account yet? <br/>you can create one here</p>
      <button type="button" onClick={() => navigate('/registration')}>register</button>
    </div>
  )
}

export default LogInPage