import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function AdminApp() {
  const [status, setStatus] = useState('Đang kiểm tra backend...');
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  useEffect(() => {
    fetch(`${apiUrl}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(`Backend status: ${data.status}`))
      .catch(() => setStatus('Không kết nối được backend.'));
  }, [apiUrl]);

  return (
    <main className="page">
      <h1>Admin App</h1>
      <p>{status}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<AdminApp />);
