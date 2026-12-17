import { useState } from 'react';
import ProductList from './components/ProductList';

export default function App() {
  const [showProducts, setShowProducts] = useState(true);
  const [name, setName] = useState('');

  function handleToggleProducts() {
    setShowProducts((prev) => !prev);
  }

  function handleNameChange(e) {
    setName(e.target.value);
  }

  
}