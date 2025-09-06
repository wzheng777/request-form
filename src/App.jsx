// src/App.jsx

import { Outlet } from 'react-router-dom';
import './App.css';

function App() {
  return (
      <div className="main-content">
        <Outlet /> {/* Child routes will render here */}
      </div>

  );
}

export default App;
// REMOVE the extra '}' that was here