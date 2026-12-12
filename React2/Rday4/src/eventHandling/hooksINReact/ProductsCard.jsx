import { useState } from 'react'

const ProductsCard = ({ name, category, price, brand, rating }) => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div style={{ height: '350px', width: '500px', border: '1px solid grey', padding: '20px', margin: '20px', background: 'wheat' }}>
        <h2>Product Name: {name}</h2>
        <h2>Category: {category}</h2>
        <p className="fs-4"><b>Price</b>: {price}</p>
        <p className="fs-4"><b>Brand</b>: {brand}</p>
        <p className="fs-4"><b>Rating</b>: {rating}</p>


      <button className='btn btn-primary' onClick={() => setCount(count + 1)}>add</button> Quantity : {count}
      <button className='btn btn-danger' onClick={() => setCount(Math.max(0, count - 1))} disabled={count === 0}>minus</button>

      </div>
</>

  )
}

export default ProductsCard
