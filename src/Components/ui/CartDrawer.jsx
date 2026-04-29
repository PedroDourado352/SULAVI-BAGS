import { useCart } from '../../context/CartContext';
import { fmt } from '../../data/produtos';

export default function CartDrawer() {
  const { items, removeItem, updateQty, totalItems, totalPrice, cartOpen, setCartOpen } = useCart();

  return (
    <>
      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)} />
      )}
      <div className={`cart-drawer${cartOpen ? ' open' : ''}`}>
        <div className="cart-drawer-header">
          <h5>Carrinho <span className="cart-count-label">({totalItems})</span></h5>
          <button className="cart-drawer-close" onClick={() => setCartOpen(false)} aria-label="Fechar carrinho">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <i className="bi bi-bag" style={{ fontSize: '3rem', color: '#ddd' }}></i>
              <p>Seu carrinho está vazio</p>
              <button className="cart-continue-btn" onClick={() => setCartOpen(false)}>
                Ver Produtos
              </button>
            </div>
          ) : (
            items.map(item => (
              <div className="cart-item" key={item.id}>
                <div
                  className="cart-item-img"
                  style={{ '--ph-color': item.cor || '#c893d9' }}
                />
                <div className="cart-item-info">
                  <div className="cart-item-nome">{item.nome}</div>
                  <div className="cart-item-preco">{fmt(item.preco)}</div>
                  <div className="cart-item-actions">
                    <div className="cart-item-qty">
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <button className="cart-item-remove" onClick={() => removeItem(item.id)} aria-label="Remover item">
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-total">
              <span>Total</span>
              <strong>{fmt(totalPrice)}</strong>
            </div>
            <button className="cart-checkout-btn">
              <i className="bi bi-lock"></i> Finalizar Compra
            </button>
            <button className="cart-continue-btn" onClick={() => setCartOpen(false)}>
              Continuar Comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
}
