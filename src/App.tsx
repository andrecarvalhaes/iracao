import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import CustomerView from './components/CustomerView';
import DeliveryView from './components/DeliveryView';

const AppContent: React.FC = () => {
  const { viewMode } = useApp();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAFAFA' }}>
      <Header />
      {viewMode === 'customer' ? <CustomerView /> : <DeliveryView />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
