import { useMemo, useState } from 'react';
import './App.css';

const shop = 'https://www.glowfidence.co.ke';
const products = [
  { name: 'Anua Rice 70+ Ceramide Glow Collagen Mask', brand: 'ANUA', category: 'Masks', price: 575, image: `${shop}/uploads/1787576506200-anua-rice.png`, href: `${shop}/anua-rice-70-ceramide-glow-collagen-mask-62`, badge: 'BESTSELLER' },
  { name: 'Biodance Sea Kelp Real Deep Mask', brand: 'BIODANCE', category: 'Masks', price: 499, image: `${shop}/uploads/1786832139253-biodance-sea-kelp-mask.png`, href: `${shop}/biodance-sea-kelp-real-deep-mask-44`, badge: 'LOVED BY YOU' },
  { name: 'Hydro Ceranol Real Deep Facial Sheet Mask', brand: 'BIODANCE', category: 'Masks', price: 499, image: `${shop}/uploads/1786832251042-biodance-hydroceranol-mask.png`, href: `${shop}/biodance-hydro-ceranol-real-deep-facial-sheet-mask-43`, badge: 'BESTSELLER' },
  { name: 'Rejuvenating Caviar PDRN Real Deep Mask', brand: 'BIODANCE', category: 'Masks', price: 550, image: `${shop}/uploads/1786832304249-biodance-caviar-mask.png`, href: `${shop}/rejuvenating-caviar-pdrn-real-deep-mask-38`, badge: 'GLOW PICK' },
  { name: 'Kojic Acid Turmeric Brightening Gel Mask', brand: 'MEDICUBE', category: 'Skincare', price: 599, image: `${shop}/uploads/1781032207752-medi1.png`, href: `${shop}/kojic-acid-turmeric-brightening-gel-mask-18`, badge: 'JUST GLOWING' },
  { name: 'Acne Treatment Bar with 10% Benzoyl Peroxide', brand: 'PANOXYL', category: 'Skincare', price: 1250, image: `${shop}/uploads/1781031885323-pan1.png`, href: `${shop}/acne-treatment-bar-with-10-benzoyl-peroxide-17`, badge: 'SKINCARE STAPLE' },
  { name: 'Cicaplast B5 Pro Mask', brand: 'LA ROCHE-POSAY', category: 'Skincare', price: 550, image: `${shop}/uploads/1780765584656-lrp-cicaplast-b5.png`, href: `${shop}/cicaplast-b5-pro-mask-16`, badge: 'COMFORT CARE' },
  { name: 'Snail Essence Face Sheet Masks', brand: 'HCHANA', category: 'Masks', price: 150, oldPrice: 500, image: `${shop}/uploads/1786836887433-snail-1.png`, href: `${shop}/snail-essence-face-sheet-masks-12`, badge: 'GLOW DEAL' },
];
const categories = ['All', 'Skincare', 'Body', 'Sun Care', 'K-Beauty'];
const brands = [
  ['Anua', `${shop}/uploads/1787740295686-logo-anua.png`], ['Biodance', `${shop}/uploads/1787740360238-biodance-logo.png`],
  ['Celimax', `${shop}/uploads/1787740538456-celimax-logo.png`], ['COSRX', `${shop}/uploads/1787740558056-logo-cosrx.png`],
  ['Isntree', `${shop}/uploads/1787740414319-logo-isntree.png`], ['Medicube', `${shop}/uploads/1787740392820-medicube.png`],
];
const stories = [
  { image: `${shop}/uploads/1787245426654-medicube-yellow-3.png`, alt: 'Medicube brightening mask', meta: 'THE ROUTINE EDIT · 3 MIN READ', title: 'Build a routine that feels like you.', href: '#glow-picks', action: 'Explore skincare' },
  { image: `${shop}/uploads/1787576506200-anua-rice.png`, alt: 'Anua rice glow collagen mask', meta: 'K-BEAUTY · YOUR QUICK GUIDE', title: 'Curious about K-Beauty? Start here.', href: '#glow-picks', action: 'Explore K-Beauty' },
  { image: 'https://www.glowfidence.co.ke/hero-glow-team.jpg', alt: 'Glow Fidence customer with skincare', meta: 'A REAL GLOW COMMUNITY', title: 'Your skin, your story, your glow.', href: '#about', action: 'Meet Glow Fidence' },
];

function Sparkle({ className = '' }) { return <span className={`sparkle ${className}`} aria-hidden="true">✦</span>; }
function Eyebrow({ children }) { return <span className="section-kicker"><Sparkle />{children}</span>; }

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [email, setEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('Get first dibs on new drops, skin tips and feel-good deals.');

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'All'
        || (activeCategory === 'K-Beauty' && ['ANUA', 'BIODANCE', 'MEDICUBE'].includes(product.brand))
        || (activeCategory === 'Body' && product.category === 'Body')
        || (activeCategory === 'Sun Care' && product.category === 'Sun Care')
        || (activeCategory === 'Skincare' && product.category === 'Skincare');
      return matchesCategory && (!query || `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query));
    });
  }, [activeCategory, search]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToBag(product) {
    setCart((items) => {
      const match = items.find((item) => item.name === product.name);
      return match ? items.map((item) => item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }
  function subscribe(event) {
    event.preventDefault();
    setNewsletterMessage(`You're on the list, ${email}! Keep an eye on your inbox.`);
    setEmail('');
  }

  return (
    <div className="storefront">
      <div className="shipping-ribbon"><div className="shipping-ribbon__track"><span>✨ FREE DELIVERY COUNTRYWIDE ON ORDERS OVER <b>KSh 5,000</b></span><span>✨ FREE DELIVERY COUNTRYWIDE ON ORDERS OVER <b>KSh 5,000</b></span><span>✨ FREE DELIVERY COUNTRYWIDE ON ORDERS OVER <b>KSh 5,000</b></span></div></div>
      <header className="header">
        <button className="mobile-menu-button" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        <a className="wordmark" href="#home" aria-label="Glow Fidence Co. home"><Sparkle /><span>Glow <em>Fidence</em> Co.</span></a>
        <div className="header-tools">
          <button type="button" className="header-icon" aria-label="Search products" aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg></button>
          <button type="button" className="header-icon bag-icon" aria-label={`Open bag, ${cartCount} items`} onClick={() => setCartOpen(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1.2 12H5.2L4 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3M4 11h16" /></svg><span className="bag-count">{cartCount}</span></button>
          <a className="account-link" href={shop}>Account</a>
        </div>
      </header>
      {searchOpen && <div className="search-strip"><label htmlFor="product-search">Find your next glow</label><input id="product-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products or brands…" autoFocus /><button type="button" onClick={() => { setSearch(''); setSearchOpen(false); }}>Close</button></div>}
      <nav className={`navigation${menuOpen ? ' navigation--open' : ''}`} aria-label="Main navigation">
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#about" onClick={() => setMenuOpen(false)}>Brand</a>
        <a href="#glow-picks" onClick={() => { setActiveCategory('Skincare'); setMenuOpen(false); }}>Skincare <span>⌄</span></a>
        <a href="#glow-picks" onClick={() => { setActiveCategory('Body'); setMenuOpen(false); }}>Bodycare <span>⌄</span></a>
        <a href="#glow-picks" onClick={() => { setActiveCategory('Sun Care'); setMenuOpen(false); }}>Suncare <span>⌄</span></a>
        <a href="#glow-picks" onClick={() => { setActiveCategory('K-Beauty'); setMenuOpen(false); }}>K-Beauty</a>
        <a className="sale-link" href="#glow-picks" onClick={() => { setActiveCategory('All'); setMenuOpen(false); }}>Sale 🔥</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy" id="about"><span className="hero-kicker"><Sparkle /> BEAUTY THAT GETS YOU</span><h1>Glow With<br /><em>Confidence</em></h1><p>Premium Korean &amp; international skincare, body care and sun care — curated for every skin tone and delivered across Kenya.</p><a className="pill-button" href="#glow-picks">Shop Now <span aria-hidden="true">⟶</span></a>
            <div className="hero-stats"><div><strong>100<span>+</span></strong><small>Glow essentials</small></div><i /><div><strong>20<span>+</span></strong><small>Trusted brands</small></div><i /><div><strong>4.9<span>★</span></strong><small>Happy skin days</small></div></div>
          </div>
          <div className="hero-visual"><img src="https://www.glowfidence.co.ke/hero-glow-team.jpg" alt="Glow Fidence customer holding a curated set of K-beauty skincare products" /><span className="hero-visual__tag"><Sparkle /> K-Beauty, Kenya</span><div className="hero-stamp"><span>YOUR SKIN.<br />YOUR GLOW.</span><Sparkle /></div></div>
          <span className="hero-deco hero-deco--one">✧</span><span className="hero-deco hero-deco--two">✦</span>
        </section>

        <section className="trust-strip" aria-label="Why shop Glow Fidence"><div><span className="trust-icon">✳</span><p><strong>100% authentic</strong><small>Only the real glow</small></p></div><div><span className="trust-icon">↗</span><p><strong>Fast delivery</strong><small>Nairobi next-day · Kenya 2–4 days</small></p></div><div><span className="trust-icon">▣</span><p><strong>M-Pesa accepted</strong><small>Secure checkout with Paystack</small></p></div><div><span className="trust-icon">♡</span><p><strong>For every skin</strong><small>Curated with you in mind</small></p></div></section>

        <section className="products-section" id="glow-picks">
          <div className="section-heading"><div><Eyebrow>A little something for your skin</Eyebrow><h2>Meet your <em>glow picks.</em></h2></div><a href={shop} className="view-all">Shop all products <span>↗</span></a></div>
          <div className="product-controls"><div className="category-tabs" role="tablist" aria-label="Filter by category">{categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} type="button" role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><span className="product-count">{filteredProducts.length} little glow-ups</span></div>
          <div className="product-grid">{filteredProducts.map((product) => <article className="product-card" key={product.name}><a className="product-photo" href={product.href} target="_blank" rel="noreferrer"><span className="product-badge">{product.badge}</span><img src={product.image} alt={product.name} loading="lazy" /><span className="quick-view">View product ↗</span></a><div className="product-info"><span className="product-brand">{product.brand}</span><a className="product-name" href={product.href} target="_blank" rel="noreferrer">{product.name}</a><span className="product-category">{product.category}</span><div className="product-bottom"><span className="price">KSh {product.price.toLocaleString()}{product.oldPrice && <del>KSh {product.oldPrice.toLocaleString()}</del>}</span><button type="button" className="add-button" onClick={() => addToBag(product)}>Add to bag <span>+</span></button></div></div></article>)}{filteredProducts.length === 0 && <div className="empty-results"><Sparkle /><p>No glow picks found just yet.</p><button type="button" onClick={() => { setSearch(''); setActiveCategory('All'); }}>Clear filters</button></div>}</div>
          <a className="browse-more" href={shop}>Browse the full collection <span>→</span></a>
        </section>

        <section className="category-feature"><div className="category-feature__intro"><Eyebrow>Find your feel-good ritual</Eyebrow><h2>Care that meets<br />you <em>where you are.</em></h2><p>Whether you’re building a routine or topping up your favourites, there’s a little something for every skin day.</p><a className="outline-button" href="#glow-picks">Explore the edit <span>↗</span></a></div>
          <div className="category-tiles"><a href="#glow-picks" onClick={() => setActiveCategory('Skincare')} className="category-tile category-tile--skin"><img src={`${shop}/uploads/1787245426654-medicube-yellow-3.png`} alt="Korean skincare mask" loading="lazy" /><span>01 — EVERYDAY RITUALS</span><strong>Skincare</strong><i>↗</i></a><a href="#glow-picks" onClick={() => setActiveCategory('Sun Care')} className="category-tile category-tile--sun"><img src={`${shop}/uploads/1787576506200-anua-rice.png`} alt="Anua rice glow collagen mask" loading="lazy" /><span>02 — A LITTLE SUN LOVE</span><strong>Sun care</strong><i>↗</i></a><a href="#glow-picks" onClick={() => setActiveCategory('K-Beauty')} className="category-tile category-tile--kbeauty"><span className="tile-sparkle"><Sparkle /></span><span>03 — THE SEOUL EDIT</span><strong>K-Beauty</strong><i>↗</i></a></div>
        </section>

        <section className="brand-section"><div className="section-heading"><div><Eyebrow>The names you know, the gems you’ll love</Eyebrow><h2>Good company.<br /><em>Great skin days.</em></h2></div><a href={shop} className="view-all">View all brands <span>↗</span></a></div><div className="brand-list">{brands.map(([name, image]) => <a key={name} href={shop} aria-label={`Explore ${name}`}><img src={image} alt={`${name} logo`} loading="lazy" /></a>)}</div></section>

        <section className="newsletter"><div className="newsletter-bloom"><Sparkle /><span>GLOW NOTES</span></div><div className="newsletter-copy"><Eyebrow>A little love in your inbox</Eyebrow><h2>Get your glow <em>on.</em></h2><p>{newsletterMessage}</p></div><form className="newsletter-form" onSubmit={subscribe}><label className="sr-only" htmlFor="email">Your email address</label><div><input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required /><button type="submit">Get 15% off <span>→</span></button></div><small>Good skin energy only. Unsubscribe whenever.</small></form></section>
      </main>

      <footer className="footer"><div className="footer-main"><div className="footer-about"><a className="wordmark wordmark--footer" href="#home"><Sparkle /><span>Glow <em>Fidence</em> Co.</span></a><p>Kenya’s home for authentic Korean, Japanese &amp; international skincare. Find your routine. Find your glow.</p><div className="socials"><a href="https://www.instagram.com/glowfidence.co" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.tiktok.com/@glowfidence.co" target="_blank" rel="noreferrer">TikTok ↗</a><a href="https://www.facebook.com/glowfidence.co" target="_blank" rel="noreferrer">Facebook ↗</a></div></div><div className="footer-column"><h3>Quick links</h3><a href="#home">Home</a><a href="#about">Our brand</a><a href="#glow-picks">Shop products</a><a href="#glow-picks">Best sellers</a></div><div className="footer-column"><h3>Need a hand?</h3><a href={`${shop}/shipping-policy.html`}>Shipping policy</a><a href={`${shop}/returns-policy.html`}>Returns &amp; refunds</a><a href={shop}>Track my order</a><a href="mailto:hello@glowfidence.co.ke">Contact us</a></div><div className="footer-note"><Sparkle /><p>Good skin days<br /><em>look good on you.</em></p><span>NAIROBI · KENYA</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Glow Fidence Co. All rights reserved.</span><span>Secure payments · M-Pesa · Visa · Mastercard</span><a href="#home">Back to top ↑</a></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)} role="presentation"><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your shopping bag" onClick={(event) => event.stopPropagation()}><div className="drawer-heading"><h2>Your Bag <span>({cartCount})</span></h2><button type="button" aria-label="Close bag" onClick={() => setCartOpen(false)}>×</button></div>{cart.length === 0 ? <div className="empty-bag"><span>🛍️</span><p>Your bag is waiting for a little glow.</p><button type="button" onClick={() => setCartOpen(false)}>Keep exploring →</button></div> : <><div className="bag-items">{cart.map((item) => <div className="bag-item" key={item.name}><img src={item.image} alt="" /><div><strong>{item.name}</strong><span>Qty {item.quantity} · KSh {(item.quantity * item.price).toLocaleString()}</span></div><button type="button" aria-label={`Remove ${item.name}`} onClick={() => setCart((items) => items.filter((cartItem) => cartItem.name !== item.name))}>×</button></div>)}</div><div className="bag-total"><span>Subtotal</span><strong>KSh {cartTotal.toLocaleString()}</strong></div><a className="checkout-button" href={shop}>Continue to checkout <span>→</span></a><p className="bag-footnote">Delivery calculated at checkout · Secure M-Pesa payments</p></>}</aside></div>}
    </div>
  );
}

export default App;
