import React from 'react';

const Footer = () => {
  return (
    <>
      {/* Contact Us Section */}
      <div className="bg-green-100 p-8 text-center text-green-900">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="mb-2"><strong>Address:</strong> 123 Food Street, Baneshwor,Kathmandu </p>
        <p className="mb-2"><strong>Email:</strong> contact@aurorabites.com</p>
        <p className="mb-2"><strong>Phone:</strong> +1 (234) 567-8901</p>
      </div>

      {/* Footer */}
      <footer className="bg-green-800 text-white text-center py-6 mt-10">
        <p>&copy; 2025 Taste Aurora Bites Restaurant. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Footer;
