# iRação - E-commerce de Ração para Pets

Aplicativo de delivery de ração para pets com identidade visual do iFood.

## Funcionalidades

### Visualização Cliente
- Catálogo de produtos com filtros por categoria (Cães, Gatos, Pássaros, Peixes)
- Sistema de busca por produto ou marca
- Carrinho de compras com controle de quantidade
- Checkout completo em 3 etapas
- Sistema de compra recorrente (semanal, quinzenal, mensal)
- Múltiplas formas de pagamento (Crédito, Débito, Pix)

### Visualização Entregador
- Painel de pedidos ativos
- Notificações em tempo real de novos pedidos
- Controle de status de entregas
- Histórico de pedidos completados

## Tecnologias Utilizadas

- React 19
- TypeScript
- Vite
- Lucide React (ícones)
- Context API para gerenciamento de estado

## Como Executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## Estrutura do Projeto

```
src/
├── components/     # Componentes React
├── context/        # Context API
├── data/          # Dados mockados
├── types.ts       # TypeScript types
├── App.tsx        # Componente principal
└── main.tsx       # Entry point
```

## Design

Interface inspirada na identidade visual do iFood, utilizando:
- Cor principal: #EA1D2C (vermelho iFood)
- Tipografia moderna e limpa
- Animações suaves
- Design responsivo

## Licença

ISC
