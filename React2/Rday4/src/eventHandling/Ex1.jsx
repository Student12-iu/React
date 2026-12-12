const Ex1 = () => {

function getInput(e){
    console.log(e.target.value);

}


  return (
    <>
    <p>Ex1</p>

    {/* onChange - Event Handler */}
    User Name : <input type='text' onChange={getInput} />  <br />


    </>
  )
}

export default Ex1
