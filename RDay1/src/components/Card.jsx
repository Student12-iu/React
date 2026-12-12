function Card(props) {

    return(
        <>
        <div className="card">
            <h3 className="card-title">Name : {props.user}</h3>
            <p className="card-text">Age : {props.age}</p>
            <p className="card-text">City : {props.city}</p>
        </div>
        </>
    )
}
export default Card;
