import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import GetAllProduct from '../crud/GetAllProduct'
import EditP from '../crud/EditP'
import GetStudent from '../studentCRUD/GetStudent'

export default function App() {
  return (
    <BrowserRouter>
      <nav className="d-flex justify-content-center gap-3 my-3" aria-label="Sections">
        <Link to="/">Products</Link>
        <Link to="/students">Students</Link>
      </nav>
      <Routes>
        <Route path="/" element={<GetAllProduct />} />
        <Route path="/edit/:id" element={<EditP />} />
        <Route path="/students" element={<GetStudent />} />
      </Routes>
    </BrowserRouter>
  )
}
