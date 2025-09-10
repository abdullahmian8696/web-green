import Header from "./components/Header";
import Home from "./components/Home";
import Shop from "./components/Shop";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomizePanel from "./components/CustomizePanel";
import { Container } from 'react-bootstrap';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { useState } from 'react';
import './App.css'

const AppContent: React.FC = () => {
  const [showCustomize, setShowCustomize] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const { setTheme, setFont } = useTheme();

  const handleThemeChange = (theme: any) => {
    setTheme(theme);
  };

  const handleFontChange = (font: string) => {
    setFont(font);
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'shop':
        return <Shop />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Header onPageChange={handlePageChange} currentPage={currentPage} />
      <main>
        {renderCurrentPage()}
      </main>
      
      <Container fluid className="px-0">
        <Footer onPageChange={handlePageChange} currentPage={currentPage} />
      </Container>

      <button
        onClick={() => setShowCustomize(true)}
        className="position-fixed"
        style={{
          top: '50%',
          right: '20px',
          transform: 'translateY(-50%)',
          zIndex: 9999,
          backgroundColor: 'white',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '12px 16px',
          color: '#333',
          fontSize: '14px',
          fontWeight: '500',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontFamily: 'var(--current-font, Inter, sans-serif)'
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9M19 9H14V4H5V21H19V9Z" fill="currentColor"/>
        </svg>
        Customize Fonts & Colors
      </button>

      <CustomizePanel
        show={showCustomize}
        onHide={() => setShowCustomize(false)}
        onThemeChange={handleThemeChange}
        onFontChange={handleFontChange}
      />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}

export default App
