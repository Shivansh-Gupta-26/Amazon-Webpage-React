function Product({ name, price, image }) {
  const addToCart = () => {
    alert(`${name} added to cart`);
  };

  return (
    <div className="product">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p className="price">₹{price}</p>

      <button onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;