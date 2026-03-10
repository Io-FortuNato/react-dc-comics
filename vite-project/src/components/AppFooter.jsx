export default function AppFooter() {


  return (
    <footer>
      <div className="list">
        <div className="background-container">
          <div className="lists-wrapper">
            {/* Prima colonna */}
            <div className="list-column">
              <div className="list-group">
                <h4>DC Comics</h4>
                <ul>
                  <li>Character</li>
                  <li>Comics</li>
                  <li>Movies</li>
                  <li>TV</li>
                  <li>Games</li>
                  <li>Videos</li>
                  <li>News</li>
                </ul>
              </div>
              <div className="list-group">
                <h4>Shop</h4>
                <ul>
                  <li>Shop DC</li>
                  <li>Shop DC Collectibles</li>
                </ul>
              </div>
            </div>

            {/* Seconda colonna */}
            <div className="list-column">
              <div className="list-group">
                <h4>DC</h4>
                <ul>
                  <li>Terms Of Use</li>
                  <li>Privacy policy(New)</li>
                  <li>Ad Choices</li>
                  <li>Advertising</li>
                  <li>Jobs</li>
                  <li>Subscriptions</li>
                  <li>Talent Workshops</li>
                  <li>CPSC Certificates</li>
                  <li>Ratings</li>
                  <li>Stop Help</li>
                  <li>Concact Us</li>
                </ul>
              </div>
            </div>

            {/* Terza colonna */}
            <div className="list-column">
              <div className="list-group">
                <h4>Sites</h4>
                <ul>
                  <li>DC</li>
                  <li>MAD Magazine</li>
                  <li>DC Kids</li>
                  <li>DC Universe</li>
                  <li>DC Power Visa</li>
                </ul>
              </div>
            </div>
            <img src="/img/dc-logo-bg.png" className="imgFoot" alt="" />
          </div>
        </div>
      </div>

      <div className="container-fluid">
          <button className="btnFooter">SIGN-UP NOW</button>
          <span className="img-group">FOLLOW US
          <img src="/img/footer-facebook.png" alt="" />
          <img src="/img/footer-twitter.png" alt="" />
          <img src="/img/footer-youtube.png" alt="" />
          <img src="/img/footer-pinterest.png" alt="" />
          <img src="/img/footer-periscope.png" alt="" />
          </span>
      </div>
    </footer>
  )
}