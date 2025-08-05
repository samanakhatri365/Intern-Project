import React, { useEffect, useState } from 'react';

// Helper to decode JWT and extract userId
const getUserIdFromToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const decoded = JSON.parse(jsonPayload);
    // Adjust the key below according to your JWT payload
    return decoded.id || decoded._id || decoded.userId || null;
  } catch (error) {
    console.error('Failed to decode token', error);
    return null;
  }
};

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  useEffect(() => {
    fetch('http://localhost:5000/api/product')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products:', err));
  }, []);

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(products.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleAddToFavourite = async (product) => {
    const token = localStorage.getItem('token');
    const userId = getUserIdFromToken();
    const productId = product._id;

    if (!token || !userId || !productId) {
      alert('User not logged in or product data missing.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/favorites/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, productId }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`✅ Added to Favourite: ${product.ProductName}`);
      } else {
        alert(`❌ Failed to add to Favourite: ${data.message}`);
      }
    } catch (error) {
      console.error('Error adding to favourite:', error);
      alert('Something went wrong while adding to favourite.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {currentProducts.map(product => (
          <div
            key={product._id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={product.Thumbnail}
              alt={product.ProductName}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{product.ProductName}</h2>
              <p className="text-gray-500 text-sm mt-1">{product.Description}</p>
              <div className="mt-2 flex justify-between text-sm text-gray-700">
                <span>Rs. {product.Price}</span>
                <span>Stock: {product.Stock}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Code: {product.ProductCode}</p>

              <button
                onClick={() => handleAddToFavourite(product)}
                className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Add to Favourite
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10 space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => paginate(i + 1)}
            className={`px-4 py-2 rounded-full ${
              currentPage === i + 1
                ? 'bg-green-600 text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
