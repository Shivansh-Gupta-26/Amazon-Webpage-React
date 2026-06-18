function Header() {
  return (
    <>
      <div className="header">
        <h1 className="logo">🛒 Amazon</h1>

        <input
          type="text"
          placeholder="Search Amazon..."
          className="search"
        />

        <button className="cart-btn">
          Cart
        </button>
      </div>

      <div className="navbar">
        <span>Electronics</span>
        <span>Fashion</span>
        <span>Home</span>
        <span>Books</span>
        <span>Gaming</span>
      </div>
    </>
  );
}

export default Header;