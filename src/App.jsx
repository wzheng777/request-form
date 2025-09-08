
import { Outlet } from 'react-router-dom';


function App() {
  return (
      <div className="main-content">
        <Outlet /> {/* Child routes will render here */}
      </div>

  );
}

export default App;
