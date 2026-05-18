import React from 'react'

function App() {
  return (
    <div style={{
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#1e1e24',
      color: '#f5f5f7',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        backgroundColor: '#2a2a32',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{ 
          fontSize: '28px', 
          lineHeight: '1.3', 
          marginBottom: '10px',
          fontWeight: '600'
        }}>
          Лабораторна робота
        </h1>
        <h2 style={{ 
          fontSize: '20px', 
          color: '#00d2ff', 
          marginBottom: '20px',
          fontWeight: '400'
        }}>
          Розгортання у Cloudflare Pages
        </h2>
        
        <p style={{ 
          fontSize: '16px', 
          color: '#b9b9c3', 
          marginBottom: '30px',
          borderBottom: '1px solid #3f3f4e',
          paddingBottom: '15px'
        }}>
          Виконав студент групи <b>ІН-303</b> – Карпович Д. І.
        </p>
        
        <div>
          <h3 style={{ 
            fontSize: '16px', 
            marginBottom: '15px', 
            color: '#a2a2ad' 
          }}>
            Перевірка завантаження статики:
          </h3>
          <img 
            src="/photo.jpg" 
            alt="Статичне зображення" 
            style={{ 
              width: '100%', 
              maxHeight: '250px',
              objectFit: 'cover',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }} 
          />
        </div>
      </div>
    </div>
  )
}

export default App