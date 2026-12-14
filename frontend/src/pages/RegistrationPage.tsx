import { useState } from "react"
import userService from "../services/userService"
import type { NewUser } from "../types"
import { useNavigate } from "react-router-dom"
import ErrorMessage from "../components/ErrorMessage"

const RegistrationPage = () => {
  const [newUsername, setNewUsername] = useState('')
  const [userPassword, setUserPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const navigate = useNavigate()

  const add_user = async (event: React.SyntheticEvent) => {
    event.preventDefault()
    if (userPassword != confirmPassword) {
      setUserPassword('')
      setConfirmPassword('')
      setErrorMessage('passwords do not match')
      setTimeout(() => {
        setErrorMessage(null)
      }, 4000)
    } else {
      const user_to_add: NewUser = {
        username: newUsername,
        password: userPassword
      }
      try {
        await userService.addNew(user_to_add)
        navigate('/login')
      } catch (error) {
        console.log('error', error)
        if (user_to_add.password.length < 7) {
          setErrorMessage('password is too short')
          setTimeout(() => {
            setErrorMessage(null)
          }, 4000)
        } else {
          setErrorMessage('either there was a server error or the username is already taken')
          setTimeout(() => {
            setErrorMessage(null)
          }, 4000)
        }
      }
    }

  }

  return (
    <div className="centerdiv">
      <h1>Register</h1>
      <ErrorMessage message={errorMessage} />
      <p>Provide your information below to create a new account.</p>
      <form onSubmit={add_user}>
        <label className="inputlabel">
          username
          <br/>
          <input 
            type="text"
            placeholder="Username"
            value={newUsername}
            onChange={(event) => setNewUsername(event.target.value)}
          />
        </label>
        <br />
        <label className="inputlabel">
          password
          <br/>
          <input
            type="password" 
            placeholder="Password"
            value={userPassword}
            onChange={(event) => setUserPassword(event.target.value)}
          />
        </label>
        <br />
        <label className="inputlabel">
          confim password
          <br/>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </label>
        <br/>
        <button type="submit">register</button>
      </form>
    </div>
  )
}

export default RegistrationPage