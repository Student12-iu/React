import { useEffect, useState } from 'react'
import DeleteProduct from './DeleteProduct';
import AddProduct from './AddProduct';
import { useNavigate } from 'react-router-dom';

const GetAllProduct = () => {

    const [products, setProducts] = useState([]);

    const navigate = useNavigate();

    function getProducts() {
        fetch('http://localhost:3000/products')
            .then((resp) => resp.json())
            .then((data) => setProducts(data))
            .catch((error) => console.log(error))
    }

    useEffect(() => {
        getProducts();
    }, [])

    return (
        <>

            <AddProduct onAdded={record => setProducts(list => [...list, record])} />
            <h3 >Get All Products</h3>
            <div className='container mt-3'>
                <div className='row'>


                    {
                        products.map((product) => (
                            <div className='col-md-4 mb-3' key={product.id}>
                                <div className='card shadow p-3'>


                                    <p>Product id:{product.id}</p>
                                    <p>Product name:{product.name}</p>
                                    <p>Product price:{product.price}</p>
                                    <p>Product category:{product.category}</p>
                                    <DeleteProduct onDeleted={id => setProducts(list => list.filter(record => record.id !== id))} id={product.id} />
                                    <button className='btn btn-primary mt-1' onClick={() => navigate(`/edit/${product.id}`)}>Edit</button>
                                </div></div>
                        ))
                    }
                </div>
            </div>


        </>
    )
}

export default GetAllProduct
