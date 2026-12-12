import { useEffect, useState } from 'react'

const F1 = () => {

    const [products, setProducts] = useState([]);

   const [search , setSearch ] = useState('');

    useEffect(() => {

        fetch('https://fakestoreapi.com/products')
            .then(resp => resp.json())
            .then(data => setProducts(data))

    }, [])

    let filteredProduct = products.filter((pro)=> pro.category.includes(search))

    return (
        <>

            <p>F1.jsx</p>


            <label className='fw-bold'>Search :</label> <input type='text' value={search} onChange={(e)=>setSearch(e.target.value)} />

            <div className="container mt-5">

                <div className="row">

                    {
                        filteredProduct.map((product) => (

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

export default F1
