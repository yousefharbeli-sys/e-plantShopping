import React from 'react';

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  const totalPrice = (item.price * item.quantity).toFixed(2);

  return (
    <div style={styles.container}>
      <img
        src={item.image || 'https://placeholder.com'}
        alt={item.name}
        style={styles.image}
      />

      <div style={styles.details}>
        <h4 style={styles.title}>{item.name}</h4>
        <p style={styles.price}>Price: ${item.price.toFixed(2)}</p>
        <p style={styles.subtotal}>Subtotal: ${totalPrice}</p>
      </div>

      <div style={styles.actions}>
        <div style={styles.quantityControl}>
          <button
            onClick={() => onDecrease(item.id)}
            style={styles.btn}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span style={styles.quantity}>{item.quantity}</span>
          <button
            onClick={() => onIncrease(item.id)}
            style={styles.btn}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          onClick={() => onRemove(item.id)}
          style={styles.removeBtn}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px',
    marginBottom: '10px',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: '#fff',
  },
  image: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '6px',
    marginRight: '15px',
  },
  details: {
    flex: 1,
  },
  title: {
    margin: '0 0 5px 0',
    fontSize: '16px',
    color: '#333',
  },
  price: {
    margin: '0 0 5px 0',
    fontSize: '14px',
    color: '#666',
  },
  subtotal: {
    margin: 0,
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '10px',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  btn: {
    width: '28px',
    height: '28px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    backgroundColor: '#f8f9fa',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  quantity: {
    fontSize: '15px',
    fontWeight: 'bold',
    minWidth: '20px',
    textAlign: 'center',
  },
  removeBtn: {
    padding: '5px 10px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#ff4d4f',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default CartItem;
