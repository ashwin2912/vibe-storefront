import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>Vibe Store</h1>
          <nav>
            <a href="#">Shop</a>
            <a href="#">About</a>
            <a href="#">Cart</a>
          </nav>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h2>Welcome to Vibe Store</h2>
          <p>Discover amazing products</p>
        </section>

        <section className="products">
          <div className="product-card">
            <div className="product-image">Product 1</div>
            <h3>Cool Product</h3>
            <p className="price">$29.99</p>
            <button className="btn-primary">Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">Product 2</div>
            <h3>Awesome Item</h3>
            <p className="price">$39.99</p>
            <button className="btn-primary">Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">Product 3</div>
            <h3>Great Deal</h3>
            <p className="price">$19.99</p>
            <button className="btn-secondary">Wishlist</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 Vibe Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
