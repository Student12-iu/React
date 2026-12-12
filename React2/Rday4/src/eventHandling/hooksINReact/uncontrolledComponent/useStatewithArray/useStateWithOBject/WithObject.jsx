import { useState } from 'react'

const WithObject = () => {

    const [students, setStudents] = useState({
        id: 1,
        uname: 'Zoro',
        marks: 90
    });


    function changeName() {
        setStudents({
            ...students,
            uname: 'sanji'
        })
    }

    const [name, setName] = useState("Zoro");

    function changeName2() {
        setName("Obito");
    }


    const [bike, setBike] = useState('Ducati');

    const [newBike, setNewBike] = useState('');

    function changeBike() {
        setBike(newBike);
    }

    const [car , setCar] = useState('BMW');

    const [newCar , setNewCar] = useState('');

    function changeCar(){
        setCar(newCar);
    }

   const [color , setColor]= useState('Red');

   const [newColor , setNewColor] = useState('');

   function changeColor(){
    setColor(newColor);
   }

    const [student , setStudent] = useState({
    name: "Rahul",
    age: 22,
    course: "React"
    })

    const [newStu , setNewStu] = useState('');

    function changeStudent(){
       setStudent({ ...student,
        name : newStu
       });
    }

    const [phone , setPhone] = useState({

    brand: "Samsung",
    model: "S24",
    price: 75000

    })

    const [newModel , setNewModel] = useState('');

    function changeModel(){
        setPhone({
            ...phone,
            model : newModel
        });
    }

    const [fruit , setFruit] = useState("Apple");

   function changeFruit(){
      setFruit('Mango');
   }


    return (
        <>
            <p>ID : {students.id}</p>
            <p>Name : {students.uname}</p>
            <p>Marks : {students.marks}</p>

            <button onClick={changeName}>Change Name</button>

            <hr />

            <p>Name : {name}</p>
            <button onClick={changeName2}>Change Name</button>

            <hr />


            <p>Bike : {bike}</p>
            <input type="text" value={newBike} onChange={(e) => setNewBike(e.target.value)} />

            <button onClick={changeBike}>Change Bike</button>

            <hr />

            <p>Car : {car}</p>
            <input type="text" value={newCar} onChange={(e)=> setNewCar(e.target.value)} />
            <button onClick={changeCar}>Change Car</button>

            <hr />

            <div style={{height: '150px', width: '250px', border: '2px solid black', backgroundColor: color}}></div>
            <input className='m-2'  type="text" value={newColor} onChange={(e)=> setNewColor(e.target.value)} />
            <button onClick={changeColor}>Change Color</button>

            <hr />

            <p>Name : {student.name}</p>
            <p>Age : {student.age}</p>
            <p>Course : {student.course}</p>
            <input type="text" value={newStu} onChange={(e)=> setNewStu(e.target.value)} />
            <button onClick={changeStudent}>Change Student</button>

            <hr />

            <p>Brand : {phone.brand}</p>
            <p>Model : {phone.model}</p>
            <p>Price : {phone.price}</p>

            <input type="text" value={newModel} onChange={(e)=> setNewModel(e.target.value)} />
            <button onClick={changeModel}>Change Model</button>

            <hr />

            <p>Fruit : {fruit}</p>
         <button onClick={changeFruit}>Change Fruit</button>


        </>
    )
}

export default WithObject
