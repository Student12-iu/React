function ProductCard(props){


    return(
          <>

          <div style={{height:'220px',width:'400px',border:'1px solid black',padding:'5px',margin:'10px', backgroundColor:'#6e36b8'}}>
            <p><b>Product Image : </b><img src={props.img} alt={props.name} style={{height:'100px',width:'100px'}} /></p>
            <h4 >Product Name : {props.name}</h4>
            <p><b>Product Price : </b>{props.price}</p>
            <p><b>Product Rating : </b>{props.rating}</p>
            <p><b>InStock : </b>{props.inStock ? "Yes" : "No"}</p>
            </div>

          </>

    )
}
export default ProductCard;
