import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import CustomCursor from './components/ui/CustomCursor';
import LoadingScreen from './components/ui/LoadingScreen';
import SinglePage from './pages/SinglePage';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <CustomCursor />
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
        
        {/* Only show the main site once loading is done (or keep it in DOM behind loading screen) */}
        <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.6s ease' }}>
          <Navbar />
          <SinglePage />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
