const HomePage = () => {
  // user is saved as a string "user", this removes the outer " symbols 
  const user = localStorage.getItem('loggedhungyUser')?.replaceAll('"', '')
  return (
    <div className="centerdiv text-fade-in" >
      <h1>Welcome to your own recipe archive!</h1>
      <p>currently logged in as: {user}</p>
    </div>
  )
}

export default HomePage