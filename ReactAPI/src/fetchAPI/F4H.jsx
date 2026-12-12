import { useEffect, useState } from 'react'

const F4H = () => {

    const [products, setProducts] = useState([]);

    const [category, setCategory] = useState("");

    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        const base = 'https://fakestoreapi.com/products';
        const url = category ? base + '/category/' + encodeURIComponent(category) : base;
        fetch(url, { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error('Could not load products.');
                return response.json();
            })
            .then(data => { setProducts(data); setError(''); })
            .catch(error => {
                if (!controller.signal.aborted) { setProducts([]); setError(error.message); }
            });
        return () => controller.abort();
    }, [category]);

    return (
        <>

           {error && <p role="alert">{error}</p>}
           <select aria-label="Product category" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value=''>All Products</option>
                <option value="men's clothing">Mens clothing</option>
                <option value="women's clothing">Womens clothing</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
            </select>

            <div className='container mt-5'>
                <div className='row'>
                    {
                        products.map((product) => (
                            <div className='col-md-4 mb-4' key={product.id}>
                                <div className='card shadow h-100 p-3'>
                                    <img
                                        src={product.image}
                                        className="card-img-top"
                                        style={{ height: "200px", objectFit: "contain" }}
                                        alt={product.title}
                                    />
                                    <div className='card-body'>
                                        <p>Product id: {product.id}</p>
                                        <h4>Product title: {product.title}</h4>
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

export default F4H
