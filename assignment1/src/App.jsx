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

  return (
    <main style={{ maxWidth: '600px', margin: '32px auto', fontFamily: 'sans-serif' }}>
      <h1>React Product Dashboard</h1>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="user-name">Your Name: </label>
        <input
          id="user-name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Enter your name"
        />
      </div>

      <p>Hello, {name}</p>

      <button type="button" onClick={handleToggleProducts}>
        {showProducts ? 'Hide Products' : 'Show Products'}
      </button>

      {showProducts && <ProductList />}
    </main>
  );
}