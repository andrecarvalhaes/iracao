import React, { useState } from 'react';
import { Search } from 'lucide-react';
import CategoryFilter from './CategoryFilter';
import ProductCard from './ProductCard';
import Cart from './Cart';
import Checkout from './Checkout';
import { products } from '../data/products';

const CustomerView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '24px'
      }}>
        {/* Hero Banner */}
        <div style={{
          backgroundColor: '#FFF0F1',
          borderRadius: '16px',
          padding: '40px',
          marginBottom: '32px',
          background: 'linear-gradient(135deg, #FFF0F1 0%, #FFE5E7 100%)'
        }}>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#3E3E3E',
            marginBottom: '12px'
          }}>
            Ração para seu pet com entrega rápida! 🐾
          </h1>
          <p style={{
            fontSize: '18px',
            color: '#717171',
            marginBottom: '24px'
          }}>
            As melhores marcas com os melhores preços
          </p>

          {/* Search Bar */}
          <div style={{
            position: 'relative',
            maxWidth: '600px'
          }}>
            <Search
              size={20}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#717171'
              }}
            />
            <input
              type="text"
              placeholder="Buscar por ração, marca..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '16px 16px 16px 48px',
                borderRadius: '12px',
                border: '2px solid #E0E0E0',
                fontSize: '16px',
                backgroundColor: 'white'
              }}
            />
          </div>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Products Grid */}
        <div style={{ marginTop: '32px' }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#3E3E3E',
            marginBottom: '20px'
          }}>
            {selectedCategory === 'all' ? 'Todos os produtos' :
             selectedCategory === 'dog' ? 'Rações para Cachorros' :
             selectedCategory === 'cat' ? 'Rações para Gatos' :
             selectedCategory === 'bird' ? 'Rações para Pássaros' :
             'Rações para Peixes'}
            <span style={{ color: '#717171', fontWeight: 'normal', marginLeft: '8px' }}>
              ({filteredProducts.length})
            </span>
          </h2>

          {filteredProducts.length === 0 ? (
            <div style={{
              padding: '60px',
              textAlign: 'center',
              backgroundColor: '#F5F5F5',
              borderRadius: '12px',
              color: '#717171'
            }}>
              <p style={{ fontSize: '16px' }}>Nenhum produto encontrado</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Floating Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#EA1D2C',
            color: 'white',
            boxShadow: '0 4px 16px rgba(234, 29, 44, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            zIndex: 100,
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          🛒
        </button>
      </div>

      {/* Cart and Checkout Modals */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </>
  );
};

export default CustomerView;
