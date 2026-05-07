import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MapPage from './pages/MapPage';
import LandmarkPage from './pages/LandmarkPage'; 
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/landmark/:id" element={<LandmarkPage />} />
      </Routes>
    </Router>
  );
}

export default App;

