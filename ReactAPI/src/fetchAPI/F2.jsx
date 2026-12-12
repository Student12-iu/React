import { useState } from 'react'

const F2 = () => {

    const [category, setCategory] = useState('mens');
    const products = {
        mens: ['tshirt', 'pants', 'jeans'],
        womens: ['salwar', 'saree', 'dress'],
        electronics: ['phone', 'laptop', 'charger'],
        beauty: ['makeup', 'hair-dryer', 'sunscreen']
    }[category];

    return (
        <>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value='mens'>Mens clothing</option>
                <option value='womens'>Womens clothing</option>
                <option value='electronics'>Electronics</option>
                <option value='beauty'>Beauty</option>
            </select>

            <p>Products :</p>
            {
                products.map((pro) => (
                    <p key={pro}>{pro}</p>

                ))
            }
        </>
    )
}

export default F2
