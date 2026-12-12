import { useEffect, useState } from 'react'

const F3 = () => {

const [products , setProducts] = useState([]);
const [category , setCategory] = useState('');

 useEffect(() => {

        fetch(`https://fakestoreapi.com/products/category/${category}`)
            .then(resp => resp.json())
            .then(data => setProducts(data))
            .catch(error=>console.log(error))

    }, [category])

  return (
    <>
     <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="men's clothing">Mens clothing</option>
                <option value="women's clothing">Womens clothing</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
            </select>

             <div className="container mt-5">

                <div className="row">

                    {
                        products.map((product) => (

                            <div className="col-md-4 mb-4" key={product.id}>

                                <div className="card shadow h-100 p-3">

                                    <img
                                        src={product.image}
                                        className="card-img-top"
                                        style={{ height: "200px", objectFit: "contain" }}
                                        alt={product.title}
                                    />

                                    <div className="card-body">

                                        <p>Product id: {product.id}</p>

                                        <h5 className="card-title">
                                            {product.title}
                                        </h5>

                                        <p>Product Price: ${product.price}</p>

                                        <p>Product Description: {product.description}</p>

                                        <p>Product Category: {product.category}</p>

                                    </div>

                                </div>

                            </div>

                        ))
                    }

                </div>

            </div>


    </>
  )
}

export default F3
