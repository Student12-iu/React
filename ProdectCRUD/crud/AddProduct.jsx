import { useState } from 'react'

const AddProduct = ({ onAdded }) => {

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');

    function addProduct(e) {

        e.preventDefault();
        const form = e.currentTarget;

        const newProduct = {
            name: name,
            price: Number(price),
            category: category
        }

        fetch('http://localhost:3000/products', {

            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProduct)
        })
            .then(resp => { if (!resp.ok) throw new Error('Save failed'); return resp.json(); })
            .then(data => { onAdded(data); form.reset(); setName(''); setPrice(''); setCategory(''); })
            .catch((error) => alert(error.message))
    }

    return (
        <>

            <h3>Add Product</h3>

            <form onSubmit={addProduct}>

                Product Name: <input required className='mb-2 form-control w-25' type='text' onChange={(e) => setName(e.target.value)} /> <br />
                Product Price: <input required className='mb-2 form-control w-25' type='number' min='0' step='any' onChange={(e) => setPrice(e.target.value)} /> <br />
                Product Category: <input required className='mb-2 form-control w-25' type='text' onChange={(e) => setCategory(e.target.value)} /> <br />
                <button className='btn btn-secondary ms-2' type='submit'>Add Product</button>

            </form>


        </>
    )
}

export default AddProduct
