function Cart({ cartItems, removeFromCart }) {

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      <div className="grid">
        {cartItems.map((item, index) => (
          <div key={index} className="box">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => removeFromCart(index)}>Remove</button>
          </div>
        ))}
      </div>

      {cartItems.length > 0 && (
        <h3 className="total">Total: ₹{totalAmount}</h3>
      )}
    </div>
  );
}

export default Cart;