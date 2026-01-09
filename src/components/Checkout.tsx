import React, { useState } from 'react';
import { X, CreditCard, Smartphone, Wallet, Repeat, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ isOpen, onClose }) => {
  const { cart, createOrder } = useApp();
  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('R. João Silva, 123');
  const [complement, setComplement] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState<'weekly' | 'biweekly' | 'monthly'>('monthly');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 9.90;
  const total = subtotal + deliveryFee;

  const handleSubmit = () => {
    const orderData = {
      items: cart,
      total,
      address: `${address}${complement ? ', ' + complement : ''}`,
      paymentMethod: paymentMethod === 'credit' ? 'Cartão de Crédito' : paymentMethod === 'debit' ? 'Cartão de Débito' : 'Pix',
      customerName: name,
      customerPhone: phone,
      recurring: isRecurring ? {
        frequency,
        nextDelivery: new Date(Date.now() + (frequency === 'weekly' ? 7 : frequency === 'biweekly' ? 14 : 30) * 24 * 60 * 60 * 1000),
        active: true
      } : undefined
    };

    createOrder(orderData);
    onClose();
    setStep(1);
    // Reset form
    setName('');
    setPhone('');
    setComplement('');
    setIsRecurring(false);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 1002,
          animation: 'fadeIn 0.2s'
        }}
      />

      {/* Checkout Modal */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '90vh',
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        zIndex: 1003,
        display: 'flex',
        flexDirection: 'column',
        animation: 'scaleIn 0.3s'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #F5F5F5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#3E3E3E'
          }}>
            Finalizar Pedido
          </h2>
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'transparent',
              color: '#717171',
              padding: '8px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress Steps */}
        <div style={{
          display: 'flex',
          padding: '20px 24px',
          gap: '8px'
        }}>
          {[1, 2, 3].map(num => (
            <div
              key={num}
              style={{
                flex: 1,
                height: '4px',
                backgroundColor: step >= num ? '#EA1D2C' : '#F5F5F5',
                borderRadius: '2px',
                transition: 'background-color 0.3s'
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px'
        }}>
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#3E3E3E', marginBottom: '8px' }}>
                Dados de Entrega
              </h3>
              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#717171', marginBottom: '8px' }}>
                  Nome Completo
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome"
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#717171', marginBottom: '8px' }}>
                  Telefone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(00) 00000-0000"
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#717171', marginBottom: '8px' }}>
                  Endereço
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', color: '#717171', marginBottom: '8px' }}>
                  Complemento (opcional)
                </label>
                <input
                  type="text"
                  value={complement}
                  onChange={(e) => setComplement(e.target.value)}
                  placeholder="Apto, bloco, etc."
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#3E3E3E', marginBottom: '8px' }}>
                Forma de Pagamento
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'credit', icon: CreditCard, label: 'Cartão de Crédito' },
                  { id: 'debit', icon: CreditCard, label: 'Cartão de Débito' },
                  { id: 'pix', icon: Smartphone, label: 'Pix' }
                ].map(method => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '16px',
                      borderRadius: '8px',
                      backgroundColor: paymentMethod === method.id ? '#FFF0F1' : 'white',
                      border: paymentMethod === method.id ? '2px solid #EA1D2C' : '2px solid #F5F5F5',
                      transition: 'all 0.2s',
                      cursor: 'pointer'
                    }}
                  >
                    <method.icon size={24} color={paymentMethod === method.id ? '#EA1D2C' : '#717171'} />
                    <span style={{
                      fontSize: '16px',
                      fontWeight: paymentMethod === method.id ? '600' : '400',
                      color: paymentMethod === method.id ? '#EA1D2C' : '#3E3E3E'
                    }}>
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#3E3E3E' }}>
                Compra Recorrente
              </h3>

              <div
                onClick={() => setIsRecurring(!isRecurring)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  borderRadius: '8px',
                  backgroundColor: isRecurring ? '#FFF0F1' : '#F5F5F5',
                  border: isRecurring ? '2px solid #EA1D2C' : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Repeat size={24} color={isRecurring ? '#EA1D2C' : '#717171'} />
                  <div>
                    <p style={{ fontSize: '16px', fontWeight: '600', color: '#3E3E3E' }}>
                      Receber automaticamente
                    </p>
                    <p style={{ fontSize: '14px', color: '#717171' }}>
                      Configure entregas periódicas
                    </p>
                  </div>
                </div>
                <div style={{
                  width: '48px',
                  height: '28px',
                  backgroundColor: isRecurring ? '#EA1D2C' : '#B6B6B6',
                  borderRadius: '14px',
                  position: 'relative',
                  transition: 'background-color 0.2s'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    position: 'absolute',
                    top: '2px',
                    left: isRecurring ? '22px' : '2px',
                    transition: 'left 0.2s'
                  }} />
                </div>
              </div>

              {isRecurring && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{ fontSize: '14px', color: '#717171' }}>
                    Frequência de entrega
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as any)}
                    style={{ width: '100%' }}
                  >
                    <option value="weekly">Semanal</option>
                    <option value="biweekly">Quinzenal</option>
                    <option value="monthly">Mensal</option>
                  </select>
                </div>
              )}

              <div style={{
                padding: '16px',
                backgroundColor: '#F5F5F5',
                borderRadius: '8px',
                marginTop: '8px'
              }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#3E3E3E', marginBottom: '12px' }}>
                  Resumo do Pedido
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', color: '#717171' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Entrega</span>
                    <span>R$ {deliveryFee.toFixed(2)}</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '8px',
                    marginTop: '8px',
                    borderTop: '1px solid #E0E0E0',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#3E3E3E'
                  }}>
                    <span>Total</span>
                    <span>R$ {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '24px',
          borderTop: '1px solid #F5F5F5',
          display: 'flex',
          gap: '12px'
        }}>
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              style={{
                flex: 1,
                padding: '16px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                backgroundColor: 'white',
                color: '#EA1D2C',
                border: '2px solid #EA1D2C'
              }}
            >
              Voltar
            </button>
          )}
          <button
            onClick={() => {
              if (step < 3) {
                setStep(step + 1);
              } else {
                handleSubmit();
              }
            }}
            disabled={step === 1 && (!name || !phone || !address)}
            style={{
              flex: 1,
              padding: '16px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              backgroundColor: (step === 1 && (!name || !phone || !address)) ? '#B6B6B6' : '#EA1D2C',
              color: 'white',
              cursor: (step === 1 && (!name || !phone || !address)) ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              if (!(step === 1 && (!name || !phone || !address))) {
                e.currentTarget.style.backgroundColor = '#D2161F';
              }
            }}
            onMouseLeave={(e) => {
              if (!(step === 1 && (!name || !phone || !address))) {
                e.currentTarget.style.backgroundColor = '#EA1D2C';
              }
            }}
          >
            {step === 3 ? 'Confirmar Pedido' : 'Continuar'}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { transform: translate(-50%, -50%) scale(0.9); opacity: 0; }
          to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default Checkout;
