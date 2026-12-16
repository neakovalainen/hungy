const InstructionText = ({instructions}: {instructions: string}) => {
  return (
    <div>
    {
      instructions.split("\n").map((line, index) => {
        return <p id="instructionfont" key={'instruction-' + index}>{line} <br/><br></br></p>
    })
    }
    </div>
  )
}
export default InstructionText