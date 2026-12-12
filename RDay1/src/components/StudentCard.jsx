function StudentCard(props) {


    return (
        <>

            <div style={{ height: '250px', width: '200px', border: '1px solid black', padding: '5px', margin: '5px' }}>

                <h4>{props.name}</h4>
                <p>{props.id}</p>
                <p>{props.age}</p>
                <p>{props.email}</p>
                <p>{props.course}</p>
                <p>{props.marks}</p>

            </div>


        </>

    )
}
export default StudentCard;
