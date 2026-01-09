import React from 'react';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const categories = [
  { id: 'all', name: 'Todos', emoji: '🐾' },
  { id: 'dog', name: 'Cachorros', emoji: '🐕' },
  { id: 'cat', name: 'Gatos', emoji: '🐈' },
  { id: 'bird', name: 'Pássaros', emoji: '🦜' },
  { id: 'fish', name: 'Peixes', emoji: '🐠' }
];

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      overflowX: 'auto',
      padding: '16px 0',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }}>
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            borderRadius: '12px',
            backgroundColor: selectedCategory === category.id ? '#EA1D2C' : 'white',
            color: selectedCategory === category.id ? 'white' : '#3E3E3E',
            border: selectedCategory === category.id ? 'none' : '2px solid #F5F5F5',
            fontSize: '14px',
            fontWeight: '500',
            minWidth: '100px',
            transition: 'all 0.2s',
            boxShadow: selectedCategory === category.id ? '0 4px 12px rgba(234, 29, 44, 0.3)' : 'none'
          }}
          onMouseEnter={(e) => {
            if (selectedCategory !== category.id) {
              e.currentTarget.style.backgroundColor = '#F5F5F5';
            }
          }}
          onMouseLeave={(e) => {
            if (selectedCategory !== category.id) {
              e.currentTarget.style.backgroundColor = 'white';
            }
          }}
        >
          <span style={{ fontSize: '24px' }}>{category.emoji}</span>
          <span>{category.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
