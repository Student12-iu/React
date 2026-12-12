const DeleteProduct = ({id, onDeleted}) => {

    function deleteProduct() {
        fetch(`http://localhost:3000/products/${id}`, {
            method: 'DELETE',
        })
        .then(response => {
            if (!response.ok) throw new Error('Delete failed');
            onDeleted(id);
        })
        .catch(error => alert(error.message))
    }


  return (
    <>
    <button className="btn btn-danger" onClick={deleteProduct}>Delete Product</button>

    </>
  )
}

export default DeleteProduct
