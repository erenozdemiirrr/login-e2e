import React from 'react';

export default function Success() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="text-center p-5 bg-white shadow rounded">
        <h1 className="text-success">Giriş Başarılı!</h1>
        <p>Success sayfasına başarıyla ulaştınız.</p>
      </div>
    </div>
  );
}