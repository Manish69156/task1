import alpineLogo from '../assets/alpine-explore-logo.svg'
import './footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <section className="site-footer__identity" aria-label="Company information">
          <a className="site-footer__brand" href="#home">
            <img src={alpineLogo} alt="" />
            <span>
              <strong>Alpine Explore Nepal (Pvt). Ltd</strong>
              <small>Himalayas Adventure Travel &amp; Trek Company</small>
            </span>
          </a>
          <p className="site-footer__description">
            Specialist journeys across the Himalayas, including trekking, mountain expeditions,
            peak climbing, cultural tours, birdwatching, wildlife excursions and helicopter tours.
          </p>
        </section>

        <section className="site-footer__contact" aria-labelledby="footer-contact-title">
          <h2 className="site-footer__heading" id="footer-contact-title">Quick Contact</h2>
          <address>
            <span>P.O. Box: 4546, Kathmandu, Nepal</span>
            <a href="tel:+97714700714">+977 1 4700714 / 4700175 / 4701974</a>
            <a href="mailto:info@traveltrek.asia">info@traveltrek.asia</a>
          </address>
        </section>

        <section className="site-footer__payments" aria-labelledby="footer-payments-title">
          <h2 className="site-footer__heading" id="footer-payments-title">We Accept</h2>
          <ul className="site-footer__payment-list">
            <li className="site-footer__payment site-footer__payment--visa">VISA</li>
            <li className="site-footer__payment site-footer__payment--mastercard">
              <span aria-hidden="true"><i /><i /></span>
              Mastercard
            </li>
            <li className="site-footer__payment site-footer__payment--paypal">PayPal</li>
            <li className="site-footer__payment site-footer__payment--amex">AMERICAN<br />EXPRESS</li>
          </ul>
        </section>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Alpine Explore Nepal (Pvt). Ltd</span>
        <a className="site-footer__top-link" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer
