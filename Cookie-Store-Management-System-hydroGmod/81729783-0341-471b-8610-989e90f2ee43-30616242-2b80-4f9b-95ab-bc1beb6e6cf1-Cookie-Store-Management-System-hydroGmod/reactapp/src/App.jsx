import React, { useState, useEffect, useCallback } from 'react';
import CookieForm from './components/CookieForm';
import CookieList from './components/CookieList';
import { getAllCookies, getCookiesByFlavor, getCookiesSortedByPrice } from './services/api';
import './App.css';
import './styles.css';

const App = () => {
  const [cookies, setCookies] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('default');

  const fetchCookies = useCallback(async () => {
    try {
      let response;
      if (sort === 'price') {
        response = await getCookiesSortedByPrice();
      } else if (filter !== 'all') {
        response = await getCookiesByFlavor(filter);
      } else {
        response = await getAllCookies();
      }
      setCookies(response.data || []);
    } catch (error) {
      setCookies([]);
    }
  }, [filter, sort]);

  useEffect(() => {
    fetchCookies();
  }, [fetchCookies]);

  const handleFilterChange = (e) => {
    const newFilter = e.target.value;
    setFilter(newFilter);
    if (newFilter !== 'all') setSort('default');
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSort(newSort);
    if (newSort !== 'default') setFilter('all');
  };

  return (
    <div className="App">
      <h1>🍪 Cookie Store Management</h1>
      <CookieForm onAdd={fetchCookies} />
      <div className="controls">
        <select value={filter} onChange={handleFilterChange}>
          <option value="all">🍪 All Cookies</option>
          <option value="Chocolate">🍫 Chocolate</option>
          <option value="Vanilla">🍦 Vanilla</option>
          <option value="Strawberry">🍓 Strawberry</option>
        </select>
        <select value={sort} onChange={handleSortChange}>
          <option value="default">🔄 Default Order</option>
          <option value="price">💰 Sort by Price</option>
        </select>
      </div>
      <CookieList cookies={cookies} />
    </div>
  );
};

export default App;