import React, { useState } from 'react';
import { addCookie } from '../services/api';

const CookieForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    cookieName: '',
    flavor: '',
    price: '',
    quantityAvailable: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'quantityAvailable' ? parseInt(value) || '' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCookie(formData);
      setFormData({ cookieName: '', flavor: '', price: '', quantityAvailable: '' });
      onAdd();
    } catch (error) {
      console.error('Error adding cookie:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="cookieName"
        placeholder="Cookie Name"
        value={formData.cookieName}
        onChange={handleChange}
        required
      />
      <input
        name="flavor"
        placeholder="Flavor (Chocolate, Vanilla...)"
        value={formData.flavor}
        onChange={handleChange}
        required
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
      />
      <input
        name="quantityAvailable"
        type="number"
        placeholder="Quantity"
        value={formData.quantityAvailable}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Cookie</button>
    </form>
  );
};

export default CookieForm;