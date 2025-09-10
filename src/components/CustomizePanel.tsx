import React, { useState } from 'react';
import { Button, Row, Col } from 'react-bootstrap';
import { FaTimes, FaRedo } from 'react-icons/fa';

interface CustomizePanelProps {
  show: boolean;
  onHide: () => void;
  onThemeChange: (theme: any) => void;
  onFontChange: (font: string) => void;
}

const CustomizePanel: React.FC<CustomizePanelProps> = ({ 
  show, 
  onHide, 
  onThemeChange, 
  onFontChange 
}) => {
  const [selectedTheme, setSelectedTheme] = useState(0);
  const [selectedFont, setSelectedFont] = useState(0);

  const themes = [
    {
      name: 'Green Nature',
      primary: '#88ad35',
      secondary: '#698927',
      accent: '#ecf4d3',
      text: '#222222',
      textLight: '#454545'
    },
    {
      name: 'Ocean Blue',
      primary: '#2563eb',
      secondary: '#1d4ed8',
      accent: '#dbeafe',
      text: '#1e293b',
      textLight: '#475569'
    },
    {
      name: 'Sunset Orange',
      primary: '#ea580c',
      secondary: '#c2410c',
      accent: '#fed7aa',
      text: '#1c1917',
      textLight: '#44403c'
    },
    {
      name: 'Royal Purple',
      primary: '#7c3aed',
      secondary: '#6d28d9',
      accent: '#e9d5ff',
      text: '#1e1b4b',
      textLight: '#4338ca'
    },
    {
      name: 'Forest Green',
      primary: '#059669',
      secondary: '#047857',
      accent: '#d1fae5',
      text: '#064e3b',
      textLight: '#065f46'
    },
    {
      name: 'Crimson Red',
      primary: '#dc2626',
      secondary: '#b91c1c',
      accent: '#fecaca',
      text: '#1f2937',
      textLight: '#374151'
    },
    {
      name: 'Midnight Blue',
      primary: '#1e40af',
      secondary: '#1e3a8a',
      accent: '#dbeafe',
      text: '#0f172a',
      textLight: '#1e293b'
    },
    {
      name: 'Golden Yellow',
      primary: '#d97706',
      secondary: '#b45309',
      accent: '#fef3c7',
      text: '#1c1917',
      textLight: '#44403c'
    }
  ];

  const fonts = [
    { name: 'Inter', family: 'Inter, sans-serif' },
    { name: 'Bebas Neue', family: '"Bebas Neue", sans-serif' },
    { name: 'Montserrat', family: '"Montserrat", sans-serif' },
    { name: 'Playwrite AU QLD', family: '"Playwrite AU QLD", cursive' },
    { name: 'Roboto Condensed', family: '"Roboto Condensed", sans-serif' },
    { name: 'Libre Baskerville', family: '"Libre Baskerville", serif' },
    { name: 'Kode Mono', family: '"Kode Mono", monospace' },
    { name: 'Poppins', family: 'Poppins, sans-serif' },
    { name: 'Roboto', family: 'Roboto, sans-serif' },
    { name: 'Open Sans', family: 'Open Sans, sans-serif' },
    { name: 'Lato', family: 'Lato, sans-serif' },
    { name: 'Nunito', family: 'Nunito, sans-serif' },
    { name: 'Source Sans Pro', family: 'Source Sans Pro, sans-serif' },
    { name: 'Playfair Display', family: 'Playfair Display, serif' }
  ];

  const handleThemeSelect = (index: number) => {
    setSelectedTheme(index);
    onThemeChange(themes[index]);
  };

  const handleFontSelect = (index: number) => {
    setSelectedFont(index);
    onFontChange(fonts[index].family);
  };

  const randomizeTheme = () => {
    const randomIndex = Math.floor(Math.random() * themes.length);
    handleThemeSelect(randomIndex);
  };

  const randomizeFont = () => {
    const randomIndex = Math.floor(Math.random() * fonts.length);
    handleFontSelect(randomIndex);
  };

  if (!show) return null;

  return (
    <div 
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ 
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: 9999
      }}
      onClick={onHide}
    >
      <div 
        className="bg-white rounded-3 shadow-lg"
        style={{ 
          width: '90%',
          maxWidth: '600px',
          maxHeight: '90vh',
          overflow: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div 
          className="d-flex align-items-center justify-content-between p-4 border-bottom"
          style={{ backgroundColor: '#f8f9fa' }}
        >
          <h5 className="fw-bold text-dark mb-0">Generic eCommerce</h5>
          <button
            onClick={onHide}
            className="btn btn-link p-0"
            style={{ color: '#6c757d' }}
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
        <p className="text-muted mb-4">
          Use the template as-is or try different colors and fonts from the options below.
        </p>

        {/* Font Selection */}
        <div className="mb-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h6 className="fw-bold mb-0">Try Other Fonts</h6>
            <Button
              variant="link"
              onClick={randomizeFont}
              className="p-0"
              style={{ color: '#6c757d' }}
            >
              <FaRedo size={14} />
            </Button>
          </div>
          <Row className="g-2">
            {fonts.map((font, index) => (
              <Col key={index} xs={4} sm={3}>
                <Button
                  variant={selectedFont === index ? 'primary' : 'outline-secondary'}
                  className="w-100 py-2"
                  onClick={() => handleFontSelect(index)}
                  style={{
                    fontFamily: font.family,
                    fontSize: '14px',
                    fontWeight: '500',
                    border: selectedFont === index ? '2px solid' : '1px solid',
                    borderColor: selectedFont === index ? 'var(--primary-green)' : '#dee2e6'
                  }}
                >
                  Aa
                </Button>
              </Col>
            ))}
          </Row>
        </div>

        {/* Color Theme Selection */}
        <div className="mb-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h6 className="fw-bold mb-0">Try Other Colors</h6>
            <Button
              variant="link"
              onClick={randomizeTheme}
              className="p-0"
              style={{ color: '#6c757d' }}
            >
              <FaRedo size={14} />
            </Button>
          </div>
          <Row className="g-2">
            {themes.map((theme, index) => (
              <Col key={index} xs={6} sm={3}>
                <Button
                  variant="outline-secondary"
                  className="w-100 py-2 d-flex align-items-center justify-content-center"
                  onClick={() => handleThemeSelect(index)}
                  style={{
                    border: selectedTheme === index ? '2px solid' : '1px solid',
                    borderColor: selectedTheme === index ? theme.primary : '#dee2e6',
                    backgroundColor: 'white'
                  }}
                >
                  <div className="d-flex gap-1">
                    <div
                      className="rounded-circle"
                      style={{
                        width: '16px',
                        height: '16px',
                        backgroundColor: theme.primary
                      }}
                    />
                    <div
                      className="rounded-circle"
                      style={{
                        width: '16px',
                        height: '16px',
                        backgroundColor: theme.secondary
                      }}
                    />
                  </div>
                </Button>
              </Col>
            ))}
          </Row>
        </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-top">
          <div className="d-grid gap-2 w-100">
            <Button
              variant="primary"
              className="fw-bold"
              style={{
                backgroundColor: 'var(--primary-green)',
                borderColor: 'var(--primary-green)',
                padding: '12px'
              }}
            >
              Buy Now
            </Button>
            <Button
              variant="outline-primary"
              className="fw-medium"
              style={{
                borderColor: 'var(--primary-green)',
                color: 'var(--primary-green)',
                padding: '10px'
              }}
            >
              Learn how to use this template
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizePanel;
