import React from 'react';

const CookieList = ({ cookies }) => {
  if (!cookies || cookies.length === 0) {
    return <div className="no-cookies">🍪 No cookies available</div>;
  }

  return (
    <div className="cookie-list">
      {cookies.map(cookie => (
        <div key={cookie.id} className="cookie-card">
          <h3>{cookie.cookieName}</h3>
          <p><strong>Flavor:</strong> {cookie.flavor}</p>
          <p><strong>Price:</strong> <span className="price">${cookie.price}</span></p>
          <p><strong>Quantity:</strong> {cookie.quantityAvailable}</p>
        </div>
      ))}
    </div>
  );
};

export default CookieList;