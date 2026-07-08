const products = [
  {
    name: "Arc Wireless Headphones",
    category: "Audio",
    price: "$129",
    previousPrice: "$169",
    rating: "4.8",
    reviews: "2.1k",
    badge: "Best seller",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Voyage Everyday Backpack",
    category: "Travel",
    price: "$84",
    previousPrice: "$110",
    rating: "4.7",
    reviews: "940",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Luma Smart Desk Lamp",
    category: "Home",
    price: "$59",
    previousPrice: "$79",
    rating: "4.6",
    reviews: "618",
    badge: "Save 25%",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Stride Knit Sneakers",
    category: "Footwear",
    price: "$96",
    previousPrice: "$125",
    rating: "4.9",
    reviews: "1.4k",
    badge: "Limited",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Pulse Fitness Watch",
    category: "Wearables",
    price: "$149",
    previousPrice: "$199",
    rating: "4.5",
    reviews: "821",
    badge: "Deal",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Stoneware Coffee Set",
    category: "Kitchen",
    price: "$42",
    previousPrice: "$58",
    rating: "4.8",
    reviews: "384",
    badge: "Top rated",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = ["All", "Audio", "Travel", "Home", "Footwear", "Wearables"];

export default function Home() {
  return (
    <main className="store-shell">
      <section className="shop-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured catalog</p>
            <h2 id="featured-title">Popular products</h2>
          </div>
          <div className="category-tabs" aria-label="Product categories">
            {categories.map((category, index) => (
              <button
                className={index === 0 ? "active" : ""}
                key={category}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-media">
                <img src={product.image} alt={product.name} />
                <span>{product.badge}</span>
              </div>
              <div className="product-info">
                <div className="product-meta">
                  <p>{product.category}</p>
                  <p
                    aria-label={`${product.rating} stars from ${product.reviews} reviews`}
                  >
                    Star {product.rating} ({product.reviews})
                  </p>
                </div>
                <h3>{product.name}</h3>
                <div className="price-row">
                  <strong>{product.price}</strong>
                  <s>{product.previousPrice}</s>
                </div>
                <div className="actions">
                  <button type="button">Add to cart</button>
                  <button className="ghost-button" type="button">
                    View
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
