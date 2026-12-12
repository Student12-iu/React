import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const EditProduct = ({id}) => {

    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [ready, setReady] = useState(false);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');

    useEffect(() => {
        fetch(`http://localhost:3000/products/${id}`)
            .then(resp => { if (!resp.ok) throw new Error('Request failed'); return resp.json(); })
            .then((data) => {
                setName(data.name);
                setPrice(data.price);
                setCategory(data.category);
                setReady(true);
            })
            .catch((error) => setError(error.message))
    }, [id])

    function editProduct(e) {
        e.preventDefault();

        const updatedProduct = {
            name: name,
            price: Number(price),
            category: category
        }

        fetch(`http://localhost:3000/products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        })
            .then(resp => { if (!resp.ok) throw new Error('Request failed'); return resp.json(); })
            .then(() => navigate('/'))
            .catch((error) => alert(error.message))

    }

    if (error) return <p role="alert">{error}</p>;
    if (!ready) return <p>Loading product…</p>;

    return (
        <>

                <form onSubmit={editProduct}>
                    Product Name: <input required className='mb-2 form-control w-25' type='text' value={name} onChange={(e) => setName(e.target.value)} /> <br />
                    Product Price: <input required className='mb-2 form-control w-25' type='number' min='0' step='any' value={price} onChange={(e) => setPrice(e.target.value)} /> <br />
                    Product Category: <input required className='mb-2 form-control w-25' type='text' value={category} onChange={(e) => setCategory(e.target.value)} /> <br />
                    <button type='submit' className='btn btn-primary'>Update Product</button>
                </form>


        </>
    )
}

export default EditProduct
