import '../Styling/Home.css';
import React from 'react';
import Hero from '../assets/hero-left.jpg';

const HeroSection = () => {

  const products = [
    {
      name: "Wool Overcoat",
      price: "₹6,400",
      image: "https://i.pinimg.com/736x/ae/a4/6e/aea46e78118902f337abaf75ad9ed837.jpg",
    },
    {
      name: "Everyday Blazer",
      price: "₹4,900",
      image: "https://i.pinimg.com/736x/7f/56/d6/7f56d6943b991489ce701ff891354577.jpg",
    },
    {
      name: "Linen Shirt",
      price: "₹2,200",
      image: "https://i.pinimg.com/736x/ae/a4/6e/aea46e78118902f337abaf75ad9ed837.jpg",
    },
    {
      name: "Structured Trouser",
      price: "₹3,100",
       image: "https://i.pinimg.com/736x/7f/56/d6/7f56d6943b991489ce701ff891354577.jpg",
    },
  ];
  return (
    <div>
      <section className="hero-container">
        {/* Left Content Side */ }
        <div className="hero-left">
          <span className="subtitle">NEW SEASON</span>

          <h1 className="hero-heading">
            Quiet clothing, made
            to outlast the trend.
          </h1>

          <p className="hero-description">
            Meridian designs everyday essentials in natural fabrics —
            built for men and women who dress with intention, not noise.
          </p>

          <button className="cta-button">SHOP THE EDIT</button>
        </div>

        {/* Right Image/Color Box Side */ }
        <div className="hero-right">
          <div className="image-placeholder">
            <img src={ Hero } alt="picture" />
          </div>
        </div>

      </section>

      <section className='category-container'>
        <div className="men-section">
          <span>01</span>
          <h1>Men's Collection</h1>
          <a href="#men" className='explore-btn'>EXPLORE MEN'S</a>
        </div>
        <div className="women-section">
          <span>02</span>
          <h1>Women's Collection</h1>
          <a href="#women" className='explore-btn'>EXPLORE WOMEN'S</a>
        </div>
      </section>

      <section className="new-arrivals">
        <div className="arrival-header">
          <h2>Newly Arrived</h2>

          <span>04 of 48 pieces</span>
        </div>

        <div className="product-grid">
          { products.map((product) => (
            <div className="product-card" key={ product.id }>

              <div className="product-image">
                <img src={ product.image } alt={ product.name } />
              </div>

              <div className="product-info">
                <h3>{ product.name }</h3>
                <p>{ product.price }</p>
              </div>

            </div>
          )) }
        </div>
      </section>

      <section className='quoto-section'>
          <div className="quoto-container">
            <h1 className='quoto-heading'>Fewer, better.thing--designed in-house,worn for years.</h1>
            <p className='quoto-paragraph'>Meridian was founded on a simple idea: clothing should be built well enough that you stop thinking about it. Every piece is  developer over multiple season before it earns a place in th collection . </p>
          </div>
      </section>

      <section className='details-section'>
            <div className="details-container">
                <div className="details-brand">
                  <h1 className='heading-brand'>MERIDIAN</h1>
                  <p>Everyday essentials for men and women,made to last longer than the season</p>
                </div>
                <div className="details-shop">
                  <h1 className='details-color'>SHOP</h1>
                  <p>Men's Collection</p>
                  <p>Women's Collection</p>
                  <p>New Arrivals</p>
                </div>
                <div className="details-company">
                  <h1 className='details-color'>COMPANY</h1>
                  <p>About</p>
                  <p>Contact</p>
                  <p>Careers</p>
                </div>
                <div className="details-newsletter">
                  <h1 className='details-color'>NEWSLETTER</h1>
                  <p>Get quiet updates</p>
                  <p>no spam.</p>
                </div>
            </div>
      </section>

      <section className='footer-section'>
        <div className="footer-container">
          <p>© 2026 MERIDIAN</p>
          <p>Privacy.Terms.Shopping</p>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;