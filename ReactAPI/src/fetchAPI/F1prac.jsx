import { useEffect, useState } from 'react'

const F1prac = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(resp => resp.json())
            .then(data => setProducts(data))

    }, [])


    return (
        <>
            <div className='container mt-5'>
                <div className='row'>

                    {products.map((product) => (

                        <div className='col-md-4 mb-3' key={product.id}>
                            <div className='card shadow h-100 mb-3'>

                                <img src={product.image} className="card-img-top" style={{ height: "200px", objectFit: "contain" }} />

                                <div className='card-body'>

                                    <p>Product id: {product.id}</p>

                                    <h5 className="card-title"> {product.title}</h5>

                                    <p>Product Price: ${product.price}</p>

                                    <p>Product Description: {product.description}</p>

                                    <p>Product Category: {product.category}</p>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


        </>
    )
}

export default F1prac
