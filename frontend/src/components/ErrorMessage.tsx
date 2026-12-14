const ErrorMessage = ({ message }: {message: string | null}) => {
  if (message === null ) {
    return null
  } else {
    return (
      <div id="errormessage">
        {message}
      </div>
    )
  }
}

export default ErrorMessage