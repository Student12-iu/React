import { useParams } from 'react-router-dom'
import EditProduct from './EditProduct'

export default function EditP() {
  const { id } = useParams()
  return <EditProduct key={id} id={id} />
}
