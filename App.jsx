import React, { useState } from "react";
import {
  Search, UserRound, Heart, ShoppingBag, Menu, X, ArrowUpRight,
  ArrowRight, Instagram, ChevronDown
} from "lucide-react";

const categories = [
  { name: "WOMEN", note: "A considered wardrobe", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85" },
  { name: "MEN", note: "Modern essentials", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85" },
  { name: "BAGS & ACCESSORIES", note: "The finishing details", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85" },
  { name: "SHOES", note: "Made to move", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=85" }
];

const products = [
  { brand: "ATELIER EDIT", name: "Structured leather shoulder bag", price: "₦185,000", usd: "$125", tag: "NEW ARRIVAL", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85" },
  { brand: "THE MODERN FORM", name: "Everyday tailored outerwear", price: "₦240,000", usd: "$162", tag: "", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85" },
  { brand: "OBJECTS OF DESIRE", name: "Minimal leather footwear", price: "₦156,000", usd: "$105", tag: "CURATED", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85" },
  { brand: "STUDIO NOIR", name: "The signature evening edit", price: "₦198,000", usd: "$134", tag: "", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currency, setCurrency] = useState("NGN");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const nav = ["New Arrivals", "Women", "Men", "Shoes", "Bags & Accessories", "Brands", "The Edit"];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>CONSIDERED FINDS. DISTINCTIVE STYLE.</span>
        <span className="announcement-right">A NEW WAY TO DISCOVER LOP <ArrowUpRight size={12} /></span>
      </div>

      <header className="header">
        <button className="icon-button mobile-menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
        <a className="wordmark" href="#" aria-label="LOP Department Store home">
          <span className="wordmark-main">LOP</span>
          <span className="wordmark-sub">DEPARTMENT STORE</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <a key={item} href={item === "The Edit" ? "#the-edit" : "#departments"}>{item}</a>)}
        </nav>

        <div className="header-actions">
          <button className="currency-switch" onClick={() => setCurrency(currency === "NGN" ? "USD" : "NGN")} aria-label="Switch currency">
            {currency === "NGN" ? "NGN ₦" : "USD $"} <ChevronDown size={13} />
          </button>
          <button className="icon-button search-trigger" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>
          <button className="icon-button account-trigger" aria-label="Account"><UserRound size={19} /></button>
          <button className="icon-button wishlist-trigger" aria-label="Wishlist"><Heart size={19} /></button>
          <button className="icon-button bag-trigger" aria-label="Shopping bag"><ShoppingBag size={19} /><span className="bag-count">0</span></button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <div className="search-inner">
            <Search size={20} />
            <input autoFocus placeholder="Search products, brands and categories" aria-label="Search products" />
            <button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={20} /></button>
          </div>
          <p>TRY: NEW ARRIVALS · DESIGNER BAGS · EVERYDAY ESSENTIALS</p>
        </div>
      )}

      {menuOpen && (
        <div className="mobile-menu-backdrop" onClick={closeMenu}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-head">
              <a className="wordmark" href="#"><span className="wordmark-main">LOP</span><span className="wordmark-sub">DEPARTMENT STORE</span></a>
              <button className="icon-button" onClick={closeMenu} aria-label="Close menu"><X /></button>
            </div>
            {nav.map((item) => <a key={item} href="#departments" onClick={closeMenu}>{item}<ArrowUpRight size={16} /></a>)}
            <div className="mobile-menu-bottom"><span>Customer care</span><span>Instagram</span></div>
          </div>
        </div>
      )}

      <main>
        <section className="hero">
          <img className="hero-image" src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90" alt="Fashion editorial campaign" />
          <div className="hero-shade"></div>
          <div className="hero-copy">
            <p className="eyebrow light">THE LOP POINT OF VIEW · VOL. 01</p>
            <h1>Style, thoughtfully<br />considered.</h1>
            <p className="hero-description">A curated world of fashion, objects and the details that make them yours.</p>
            <a className="button button-light" href="#departments">DISCOVER THE COLLECTION <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-index"><span>01</span><span className="index-line"></span><span>03</span></div>
          <div className="hero-caption">THE NEW SEASON EDIT</div>
        </section>

        <section className="intro section-pad">
          <p className="eyebrow">WELCOME TO LOP</p>
          <h2>A considered collection<br className="desktop-break" /> for <em>every expression.</em></h2>
          <p className="intro-text">Discover distinctive pieces from the world of international fashion. Thoughtfully selected, beautifully presented and brought together in one place.</p>
        </section>

        <section className="departments section-pad" id="departments">
          <div className="section-heading">
            <div><p className="eyebrow">EXPLORE LOP</p><h2>Shop by department</h2></div>
            <a className="text-link" href="#featured">VIEW ALL <ArrowUpRight size={14} /></a>
          </div>
          <div className="category-grid">
            {categories.map((category, i) => (
              <a className="category-card" href="#featured" key={category.name}>
                <div className="category-image-wrap"><img src={category.image} alt={category.name} loading="lazy" /><span className="category-number">0{i + 1}</span><span className="category-arrow"><ArrowUpRight size={19} /></span></div>
                <div className="category-meta"><div><h3>{category.name}</h3><p>{category.note}</p></div><ArrowRight size={17} /></div>
              </a>
            ))}
          </div>
        </section>

        <section className="featured section-pad" id="featured">
          <div className="section-heading">
            <div><p className="eyebrow">SELECTED FOR YOU</p><h2>The latest arrivals</h2></div>
            <a className="text-link" href="#departments">SHOP ALL <ArrowUpRight size={14} /></a>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <button className="product-heart" aria-label={`Save ${product.name}`}><Heart size={18} /></button>
                  <button className="quick-view">QUICK VIEW <ArrowUpRight size={13} /></button>
                </div>
                <p className="product-brand">{product.brand}</p>
                <h3>{product.name}</h3>
                <p className="product-price">{currency === "NGN" ? product.price : product.usd}</p>
              </article>
            ))}
          </div>
          <p className="demo-note">Preview products and prices are illustrative placeholders, not live LOP inventory.</p>
        </section>

        <section className="brand-banner">
          <div className="brand-banner-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85" alt="Fashion campaign" loading="lazy" /></div>
          <div className="brand-banner-copy">
            <p className="eyebrow light">THE WORLD OF LOP</p>
            <h2>Good taste<br /><em>has no borders.</em></h2>
            <p>Explore a considered edit of international fashion and the labels shaping how we dress, live and express ourselves.</p>
            <a className="button button-outline-light" href="#brands">EXPLORE THE BRANDS <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="brands section-pad" id="brands">
          <div className="section-heading">
            <div><p className="eyebrow">A WORLD OF LABELS</p><h2>Names to know</h2></div>
            <a className="text-link" href="#brands">DISCOVER BRANDS <ArrowUpRight size={14} /></a>
          </div>
          <div className="brand-list">
            <span>THE DESIGNER EDIT</span><span>CONTEMPORARY LABELS</span><span>TIMELESS ICONS</span><span>EMERGING NAMES</span>
          </div>
          <p className="brand-disclaimer">Brand names and logos will be added once LOP's confirmed brand portfolio is supplied.</p>
        </section>

        <section className="editorial section-pad" id="the-edit">
          <div className="editorial-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85" alt="Curated fashion pieces" loading="lazy" /></div>
          <div className="editorial-copy">
            <p className="eyebrow">THE LOP JOURNAL · 001</p>
            <h2>Less, but<br /><em>more meaningful.</em></h2>
            <p>A point of view on personal style, considered details and the pieces worth making room for.</p>
            <a className="text-link" href="#newsletter">EXPLORE THE EDIT <ArrowUpRight size={14} /></a>
          </div>
        </section>

        <section className="newsletter section-pad" id="newsletter">
          <p className="eyebrow">A NOTE FROM LOP</p>
          <h2>Stay in the know.</h2>
          <p>Be first to discover new arrivals, considered edits and what is happening at LOP.</p>
          {subscribed ? (
            <div className="success-message">Thank you. Newsletter sign-up will be connected when the backend is ready.</div>
          ) : (
            <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" required />
              <button type="submit">SUBSCRIBE <ArrowUpRight size={14} /></button>
            </form>
          )}
          <small>By subscribing, you agree to receive updates from LOP. You can unsubscribe at any time.</small>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark wordmark-footer" href="#"><span className="wordmark-main">LOP</span><span className="wordmark-sub">DEPARTMENT STORE</span></a>
            <p>A considered destination for fashion, accessories and the details that define personal style.</p>
            <a className="social-link" href="#" aria-label="Instagram"><Instagram size={18} /> INSTAGRAM <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-column"><h4>DISCOVER</h4><a href="#departments">Women</a><a href="#departments">Men</a><a href="#departments">Shoes</a><a href="#departments">Bags & Accessories</a><a href="#featured">New arrivals</a></div>
          <div className="footer-column"><h4>HELP</h4><a href="#footer">Contact us</a><a href="#footer">Delivery information</a><a href="#footer">Returns & exchanges</a><a href="#footer">FAQs</a></div>
          <div className="footer-column"><h4>ABOUT LOP</h4><a href="#the-edit">Our story</a><a href="#brands">Our brands</a><a href="#newsletter">Journal</a><a href="#footer">Privacy policy</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} LOP DEPARTMENT STORE. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}

export default App;
