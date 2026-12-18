import { useState } from 'react'
import './home.css'

const heroSlides = [
  {
    src: 'https://www.traveltrek.asia/images/banners/mt.jpg',
    alt: 'A trekking route through the Himalayan mountains',
  },
  {
    src: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=2200&q=85',
    alt: 'Snow-covered peaks in the Himalayas',
  },
  {
    src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2200&q=85',
    alt: 'Traditional architecture in Nepal',
  },
  {
    src: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=2200&q=85',
    alt: 'A forest landscape for a wildlife journey',
  },
]

function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  function showPreviousSlide() {
    setActiveSlide((currentSlide) => (currentSlide - 1 + heroSlides.length) % heroSlides.length)
  }

  function showNextSlide() {
    setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length)
  }

  return (
    <section className="home-hero" id="home" aria-labelledby="home-title">
      <div className="home-hero__copy">
        <p className="home-hero__eyebrow">
          <span aria-hidden="true">✳</span>
          Himalayan Trekking &amp; Adventure Travel
        </p>
        <h1 id="home-title">Explore the World in Your Way</h1>
        <p className="home-hero__description">
          From guided treks and high-altitude expeditions to peak climbing, cultural tours,
          birdwatching, wildlife excursions and helicopter journeys, we create distinctive
          experiences across Nepal and the Himalayas.
        </p>
        <a className="home-hero__button" href="#primary-nav">
          Explore our journeys <span aria-hidden="true">↗</span>
        </a>
        <p className="home-hero__note">Thoughtful travel. Local knowledge. Lasting memories.</p>
      </div>

      <figure className="home-hero__image">
        <img
          key={heroSlides[activeSlide].src}
          src={heroSlides[activeSlide].src}
          alt={heroSlides[activeSlide].alt}
        />
      </figure>
      <div className="home-hero__controls" role="group" aria-label="Hero photo slides">
        <button
          className="home-hero__arrow"
          type="button"
          aria-label="Previous photo"
          onClick={showPreviousSlide}
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className="home-hero__indicators" aria-label="Choose a photo">
          {heroSlides.map((slide, index) => (
            <button
              className={`home-hero__indicator${index === activeSlide ? ' home-hero__indicator--active' : ''}`}
              key={slide.src}
              type="button"
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === activeSlide}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
        <button
          className="home-hero__arrow"
          type="button"
          aria-label="Next photo"
          onClick={showNextSlide}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}

export default Home
