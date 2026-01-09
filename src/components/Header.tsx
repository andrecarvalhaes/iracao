import React from 'react';
import { ShoppingCart, MapPin, User, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header: React.FC = () => {
  const { cart, viewMode, switchView } = useApp();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header style={{
      backgroundColor: '#EA1D2C',
      color: 'white',
      padding: '16px 24px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            letterSpacing: '-0.5px'
          }}>
            iRação
          </h1>

          {viewMode === 'customer' && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '14px'
            }}>
              <MapPin size={16} />
              <span>R. João Silva, 123</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* View Mode Switch */}
          <button
            onClick={() => switchView(viewMode === 'customer' ? 'delivery' : 'customer')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '14px',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
          >
            {viewMode === 'customer' ? (
              <>
                <Package size={18} />
                <span>Modo Entregador</span>
              </>
            ) : (
              <>
                <User size={18} />
                <span>Modo Cliente</span>
              </>
            )}
          </button>

          {viewMode === 'customer' && (
            <>
              <button style={{
                position: 'relative',
                backgroundColor: 'transparent',
                color: 'white',
                padding: '8px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User size={24} />
              </button>

              <button style={{
                position: 'relative',
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span style={{
                    backgroundColor: 'white',
                    color: '#EA1D2C',
                    borderRadius: '12px',
                    padding: '2px 8px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {totalItems}
                  </span>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
