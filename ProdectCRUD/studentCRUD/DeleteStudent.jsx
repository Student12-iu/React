const DeleteStudent = ({id, onDeleted}) => {

    function deleteStudent() {
        fetch(`http://localhost:3000/students/${id}`, {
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
    <button className="btn btn-danger" onClick={deleteStudent}>Delete Student</button>

    </>
  )
}

export default DeleteStudent
