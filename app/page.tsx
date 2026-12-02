"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Instagram, Menu, X, Plus, Minus, ShoppingBag } from "lucide-react";

const products = [
  { id: 1, name: "Essential Heavy Hoodie", category: "APPAREL", price: "₱2,490", tag: "BEST SELLER", color: "BLACK", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Twenty-Fourth Box Tee", category: "APPAREL", price: "₱1,290", tag: "NEW", color: "WHITE", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Core Logo Cap", category: "ACCESSORIES", price: "₱990", tag: "LIMITED", color: "BLACK", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Studio Graphic Tee", category: "APPAREL", price: "₱1,490", tag: "DROP 001", color: "CHARCOAL", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85" },
];

const stories = [
  { no: "01", title: "BUILT FOR THE IN-BETWEEN", type: "CAMPAIGN / 2026", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1300&q=85" },
  { no: "02", title: "THE CITY NEVER STANDS STILL", type: "CULTURE / PEOPLE", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1300&q=85" },
  { no: "03", title: "PLAY YOUR OWN GAME", type: "ESPORTS / COMMUNITY", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1300&q=85" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [cart, setCart] = useState<number[]>([]);
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const filtered = useMemo(() => filter === "ALL" ? products : products.filter(p => p.category === filter), [filter]);
  const selected = products.find(p => p.id === activeProduct);

  const addToBag = (id: number) => setCart(current => [...current, id]);
  const go = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return <main>
    <div className="announcement">INDEPENDENT UNIFORM — DROP 001 IS NOW LIVE <span>✳</span> WORLDWIDE SHIPPING SOON</div>
    <header className="header">
      <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>TWENTY<span>—</span>FOURTH</a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {[["HOME","home"],["SHOP","shop"],["LOOKBOOK","lookbook"],["ESPORTS","esports"],["JOURNAL","journal"]].map(([label,id]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
      </nav>
      <div className="header-actions"><button className="bag" onClick={() => go("shop")} aria-label="Open shopping collection"><ShoppingBag size={17}/><span>BAG ({cart.length})</span></button><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero" id="home">
      <div className="hero-image"></div><div className="hero-shade"></div>
      <div className="hero-top"><span>INDEPENDENT LABEL / EST. 2024</span><span>MANILA, PHILIPPINES ↗</span></div>
      <div className="hero-content"><p className="eyebrow light">A NEW STANDARD OF EVERYDAY UNIFORM</p><h1>THE FUTURE<br/>IS <i>YOURS.</i></h1><div className="hero-bottom"><p>Made for the ones who move<br/>culture forward.</p><button className="circle-link" onClick={() => go("shop")} aria-label="Explore collection"><ArrowDownRight size={27}/></button><span>SCROLL TO EXPLORE ↓</span></div></div>
      <div className="hero-index">T—24 / 001</div>
    </section>

    <section className="intro section-pad">
      <p className="eyebrow">01 / OUR POINT OF VIEW</p><div><h2>NOT HERE TO<br/>FOLLOW. <span>HERE TO</span><br/><span>MOVE THINGS.</span></h2><div className="intro-copy"><p>TWENTY-FOURTH is an independent uniform for a generation that creates its own direction. Rooted in street culture, built around community, and made to be lived in.</p><a className="text-link" href="#lookbook">DISCOVER OUR WORLD <ArrowUpRight size={16}/></a></div></div>
    </section>

    <section className="shop section-pad" id="shop">
      <div className="section-heading"><div><p className="eyebrow">02 / THE COLLECTION</p><h2>DROP <span>001</span></h2></div><p className="section-note">THE EVERYDAY, REDEFINED.<br/>DESIGNED TO OUTLAST THE MOMENT.</p></div>
      <div className="filters">{["ALL","APPAREL","ACCESSORIES"].map(f => <button key={f} className={filter===f?"filter active":"filter"} onClick={() => setFilter(f)}>{f}</button>)}</div>
      <div className="product-grid">{filtered.map((p,i) => <article className="product" key={p.id}><button className="product-image" onClick={() => setActiveProduct(p.id)} aria-label={"View "+p.name}><img src={p.image} alt={p.name}/><span className="product-tag">{p.tag}</span><span className="quick-view">QUICK VIEW <ArrowUpRight size={15}/></span></button><div className="product-meta"><div><p>{p.name}</p><span>{p.color} / {p.category}</span></div><strong>{p.price}</strong></div><button className="add-button" onClick={() => addToBag(p.id)}>ADD TO BAG <Plus size={14}/></button></article>)}</div>
      <div className="center-link"><a className="text-link" href="#shop">VIEW THE COLLECTION <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="manifesto"><div className="manifesto-image"></div><div className="manifesto-content"><p className="eyebrow light">03 / THE TWENTY-FOURTH MINDSET</p><h2>MAKE<br/>YOUR<br/><i>OWN</i><br/>LANE.</h2><p>There is no blueprint for what comes next. That's the point. Stay curious, stay in motion, and make it yours.</p><a className="text-link light-link" href="#journal">READ OUR JOURNAL <ArrowUpRight size={16}/></a></div><span className="manifesto-stamp">T—24<br/>IN MOTION</span></section>

    <section className="lookbook section-pad" id="lookbook"><div className="section-heading"><div><p className="eyebrow">04 / VISUAL DIARY</p><h2>THE <span>LOOKBOOK</span></h2></div><p className="section-note">A STUDY OF PEOPLE, PLACES<br/>AND EVERYTHING IN BETWEEN.</p></div><div className="story-grid">{stories.slice(0,2).map(s => <article className="story" key={s.no}><div className="story-image"><img src={s.image} alt={s.title}/><span>{s.no}</span></div><p className="eyebrow">{s.type}</p><h3>{s.title}</h3></article>)}</div></section>

    <section className="esports" id="esports"><div className="esports-image"></div><div className="esports-copy"><p className="eyebrow light">05 / BEYOND THE GAME</p><h2>BUILT BY<br/>THE <i>PLAYERS.</i></h2><p>Competition is culture. We celebrate the teams, creators and communities shaping the next era of play.</p><a className="text-link light-link" href="#journal">MEET THE COMMUNITY <ArrowUpRight size={16}/></a></div><span className="esports-label">COMMUNITY / ESPORTS / CULTURE</span></section>

    <section className="journal section-pad" id="journal"><div className="section-heading"><div><p className="eyebrow">06 / NOTES FROM THE WORLD</p><h2>THE <span>JOURNAL</span></h2></div><a className="text-link" href="#journal">ALL STORIES <ArrowUpRight size={16}/></a></div><div className="journal-row">{stories.map(s => <a href="#lookbook" className="journal-item" key={s.no}><span>{s.no}</span><div><small>{s.type}</small><h3>{s.title}</h3></div><ArrowUpRight size={20}/></a>)}</div></section>

    <section className="newsletter"><p className="eyebrow light">STAY IN THE LOOP</p><h2>DON'T MISS<br/><i>WHAT'S NEXT.</i></h2><form onSubmit={e => {e.preventDefault(); alert("Thanks for subscribing to TWENTY-FOURTH.");}}><input type="email" placeholder="YOUR EMAIL ADDRESS" required/><button type="submit" aria-label="Subscribe"><ArrowUpRight/></button></form><small>DROP ALERTS, STORIES AND THINGS WORTH KNOWING. NO NOISE.</small></section>

    <footer className="footer"><div className="footer-top"><a className="wordmark footer-mark" href="#home">TWENTY<span>—</span>FOURTH</a><p>INDEPENDENT UNIFORM<br/>FOR THE NEXT GENERATION.</p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="social">INSTAGRAM <Instagram size={16}/></a></div><div className="footer-bottom"><span>© 2026 TWENTY-FOURTH STUDIO</span><span>MANILA, PHILIPPINES</span><a href="#home">BACK TO TOP ↑</a></div></footer>

    {selected && <div className="modal-backdrop" onClick={() => setActiveProduct(null)}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProduct(null)}><X/></button><img src={selected.image} alt={selected.name}/><div><p className="eyebrow">DROP 001 / {selected.category}</p><h2>{selected.name}</h2><strong>{selected.price}</strong><p className="modal-description">An everyday essential, designed with a considered fit and made to move with you.</p><button className="modal-add" onClick={() => {addToBag(selected.id);setActiveProduct(null);}}>ADD TO BAG <Plus size={16}/></button></div></div></div>}
  </main>;
}
