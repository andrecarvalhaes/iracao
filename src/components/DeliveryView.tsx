import React, { useState, useEffect } from 'react';
import { Package, MapPin, Phone, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

const DeliveryView: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();
  const [showNotification, setShowNotification] = useState(false);
  const [notificationOrder, setNotificationOrder] = useState<Order | null>(null);
  const [lastOrderCount, setLastOrderCount] = useState(0);

  useEffect(() => {
    // Check for new orders
    const pendingOrders = orders.filter(o => o.status === 'pending');
    if (pendingOrders.length > lastOrderCount && pendingOrders.length > 0) {
      const newOrder = pendingOrders[0];
      setNotificationOrder(newOrder);
      setShowNotification(true);

      // Play notification sound (if available)
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuFzvLZiTYIG2m98OScTgwOUKnk8LVjGwU7k9j0y34tBSF1yPLaizsKElyx6OyrWBULTKXh87NgGgU7hdny2og0Bx1pt/PloU0MDlKp5fG1ZBwFPJPY88t+LQUgdcny2Ys7ChFbsen0q1kVDEyl4/O0YRoFO4TY8diJNQcdZ7Ty5aFODA1RqOXxtmMbBTuT2PPLfi0FIHbJ8tuLOwoRXLPp9KxZFQ1MpeTztGAaBTuE2PHYiTUHHWe08uWhTgwNUajl8bZjGwU7k9j0y34tBSB2yfLbizwKEVuz6fSsWRUNTKXk87RgGgU7hNjx2Ik1Bx1ntPLloU4MDVGo5fG2YxsFO5PY9Mt+LQUgdsny24s8ChFbs+n0rFkVDUyl5PO0YBoFO4TY8diJNQcdZ7Ty5aFODA1RqOXxtmMbBTuT2PTLfi0FIHbJ8tuLPAoRW7Pp9KxZFQ1MpeTztGAaBTuE2PHYiTUHHWe08uWhTgwNUajl8bZjGwU=');
      audio.play().catch(() => {});

      setTimeout(() => {
        setShowNotification(false);
      }, 5000);
    }
    setLastOrderCount(pendingOrders.length);
  }, [orders]);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return '#FF8C00';
      case 'preparing': return '#00A878';
      case 'delivering': return '#0066FF';
      case 'delivered': return '#00A878';
      case 'cancelled': return '#717171';
      default: return '#717171';
    }
  };

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Novo Pedido';
      case 'preparing': return 'Preparando';
      case 'delivering': return 'Em Entrega';
      case 'delivered': return 'Entregue';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  };

  const activeOrders = orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');
  const completedOrders = orders.filter(o => o.status === 'delivered' || o.status === 'cancelled');

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '24px'
    }}>
      {/* Notification Popup */}
      {showNotification && notificationOrder && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '24px',
          width: '400px',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          zIndex: 2000,
          animation: 'slideInRight 0.3s',
          border: '3px solid #EA1D2C'
        }}>
          <div style={{
            padding: '20px',
            backgroundColor: '#EA1D2C',
            borderTopLeftRadius: '12px',
            borderTopRightRadius: '12px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'white'
            }}>
              <Package size={28} />
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>
                  Novo Pedido Recebido!
                </h3>
                <p style={{ fontSize: '14px', opacity: 0.9 }}>
                  Pedido #{notificationOrder.id}
                </p>
              </div>
            </div>
          </div>
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="#717171" />
                <span style={{ color: '#3E3E3E' }}>{notificationOrder.address}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} color="#717171" />
                <span style={{ color: '#3E3E3E' }}>{notificationOrder.customerPhone}</span>
              </div>
              <div style={{
                marginTop: '8px',
                padding: '12px',
                backgroundColor: '#F5F5F5',
                borderRadius: '8px'
              }}>
                <span style={{ fontWeight: '600', color: '#3E3E3E' }}>
                  Total: R$ {notificationOrder.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#3E3E3E',
          marginBottom: '8px'
        }}>
          Painel do Entregador
        </h1>
        <p style={{ fontSize: '16px', color: '#717171' }}>
          Gerencie seus pedidos e entregas
        </p>
      </div>

      {/* Active Orders */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#3E3E3E',
          marginBottom: '20px'
        }}>
          Pedidos Ativos ({activeOrders.length})
        </h2>

        {activeOrders.length === 0 ? (
          <div style={{
            padding: '60px',
            textAlign: 'center',
            backgroundColor: '#F5F5F5',
            borderRadius: '12px',
            color: '#717171'
          }}>
            <Package size={64} strokeWidth={1.5} style={{ margin: '0 auto 16px' }} />
            <p style={{ fontSize: '16px' }}>Nenhum pedido ativo no momento</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '20px'
          }}>
            {activeOrders.map(order => (
              <div
                key={order.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  border: '2px solid #F5F5F5'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <span style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#3E3E3E'
                  }}>
                    #{order.id}
                  </span>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    backgroundColor: `${getStatusColor(order.status)}20`,
                    color: getStatusColor(order.status)
                  }}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  marginBottom: '16px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #F5F5F5'
                }}>
                  <div style={{ display: 'flex', alignItems: 'start', gap: '8px' }}>
                    <MapPin size={16} color="#717171" style={{ marginTop: '2px' }} />
                    <span style={{ fontSize: '14px', color: '#3E3E3E', flex: 1 }}>
                      {order.address}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={16} color="#717171" />
                    <span style={{ fontSize: '14px', color: '#3E3E3E' }}>
                      {order.customerPhone}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={16} color="#717171" />
                    <span style={{ fontSize: '14px', color: '#717171' }}>
                      {new Date(order.createdAt).toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>

                <div style={{
                  marginBottom: '16px',
                  padding: '12px',
                  backgroundColor: '#F5F5F5',
                  borderRadius: '8px'
                }}>
                  <span style={{ fontSize: '16px', fontWeight: '600', color: '#3E3E3E' }}>
                    Total: R$ {order.total.toFixed(2)}
                  </span>
                  <div style={{ fontSize: '12px', color: '#717171', marginTop: '4px' }}>
                    {order.items.length} {order.items.length === 1 ? 'item' : 'itens'}
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  {order.status === 'pending' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'preparing')}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: '#00A878',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'opacity 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      Aceitar Pedido
                    </button>
                  )}
                  {order.status === 'preparing' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'delivering')}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: '#0066FF',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'opacity 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      Iniciar Entrega
                    </button>
                  )}
                  {order.status === 'delivering' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'delivered')}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: '#00A878',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'opacity 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      <CheckCircle size={16} />
                      Finalizar Entrega
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Orders */}
      {completedOrders.length > 0 && (
        <div>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#3E3E3E',
            marginBottom: '20px'
          }}>
            Histórico ({completedOrders.length})
          </h2>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {completedOrders.slice(0, 5).map(order => (
              <div
                key={order.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  padding: '16px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: order.status === 'delivered' ? '#00A87820' : '#71717120',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {order.status === 'delivered' ? (
                      <CheckCircle size={24} color="#00A878" />
                    ) : (
                      <XCircle size={24} color="#717171" />
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: '#3E3E3E', marginBottom: '4px' }}>
                      Pedido #{order.id}
                    </div>
                    <div style={{ fontSize: '14px', color: '#717171' }}>
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')} às {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}>
                  <span style={{ fontSize: '16px', fontWeight: '600', color: '#3E3E3E' }}>
                    R$ {order.total.toFixed(2)}
                  </span>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    backgroundColor: `${getStatusColor(order.status)}20`,
                    color: getStatusColor(order.status)
                  }}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryView;
