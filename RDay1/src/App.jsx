import wirelessHeadphoneImage from "./components/wireless-headphone.jpg";
import smartWatchImage from "./components/smart-watch.jpg";
import nikeAirMaxImage from "./components/nike-air-max.jpg";
import leatherBackpackImage from "./components/leather-backpack.jpg";
import classicTShirtImage from "./components/classic-t-shirt.webp";
// import Home from "./components/Home";
// import About from "./components/About";
// import Card from "./components/Card";
// import Footer from "./components/Footer";
import StudentCard from "./components/StudentCard";
import ProductCard from "./ProductCard";


function App() {

  // javascript code

//   let user = 'Sanket';
//   let age = 23;

  const students = [
    {
      id: 1,
      name: "Rahul Sharma",
      age: 21,
      email: "rahul@example.com",
      course: "Full Stack Development",
      marks: 85
    },
    {
      id: 2,
      name: "Priya Patil",
      age: 22,
      email: "priya@example.com",
      course: "Web Development",
      marks: 92
    },
    {
      id: 3,
      name: "Amit Verma",
      age: 20,
      email: "amit@example.com",
      course: "JavaScript",
      marks: 78
    },
    {
      id: 4,
      name: "Sneha Joshi",
      age: 21,
      email: "sneha@example.com",
      course: "React JS",
      marks: 88
    },
    {
      id: 5,
      name: "Rohan Deshmukh",
      age: 23,
      email: "rohan@example.com",
      course: "Full Stack Development",
      marks: 75
    },
    {
      id: 6,
      name: "Ananya Kulkarni",
      age: 20,
      email: "ananya@example.com",
      course: "Web Development",
      marks: 95
    },
    {
      id: 7,
      name: "Vikas Singh",
      age: 22,
      email: "vikas@example.com",
      course: "JavaScript",
      marks: 69
    },
    {
      id: 8,
      name: "Pooja More",
      age: 21,
      email: "pooja@example.com",
      course: "React JS",
      marks: 82
    },
    {
      id: 9,
      name: "Karan Shah",
      age: 23,
      email: "karan@example.com",
      course: "Full Stack Development",
      marks: 90
    },
    {
      id: 10,
      name: "Neha Gupta",
      age: 20,
      email: "neha@example.com",
      course: "Web Development",
      marks: 86
    }
  ];

  const products = [
  {
    img : nikeAirMaxImage,
    name: "Nike Air Max",
    price: 4999,
    rating: 4.5,
    inStock: true
  },
  {
    img : classicTShirtImage,
    name: "Classic T-Shirt",
    price: 799,
    rating: 4.2,
    inStock: true
  },
  {
    img : smartWatchImage,
    name: "Smart Watch",
    price: 2999,
    rating: 4.6,
    inStock: true
  },
  {
    img : wirelessHeadphoneImage,
    name: "Wireless Headphones",
    price: 1999,
    rating: 4.4,
    inStock: false
  },
  {
    img : leatherBackpackImage,
    name: "Leather Backpack",
    price: 2499,
    rating: 4.3,
    inStock: true
  },

];

  return (
    <>
      {/* <h1>Welcome, {user}</h1>
      <h2>Age : {age}</h2>

      <h2>helo JSX == HTML+JS</h2>
      <p>ITV Pune</p>

      <hr /> */}

      {/* <Home /> */}

      {/* <About /> */}

      {/* <Footer /> */}

      {/* <Card user="sanket" age="23" city="pune" /><br />

      <Card user="zoro" age="25" city="wano" /><br/>

      <Card user="Asta" age="18" city="leaf kingdom" /> */}

      {/* <StudentCard /> */}

      {
        students.map((s) => (
          <StudentCard key={s.id} name={s.name} age={s.age} email={s.email} course={s.course} marks={s.marks} />
        ))
      }

        {/* <ProductCard /> */}

       {
        products.map((p)=>(
          <ProductCard key={p.name} img={p.img} name={p.name} price={p.price} rating={p.rating} inStock={p.inStock} />
        ))
       }


    </>
  )
}

export default App;
