export default function AppMain() {


  return (
    <main>
      <p className="title text-white">
       Content goes here
      </p>
      <div className="navbar navbar-dark bg-primary p-5">
        <div className="container">
          <ul className="navbar-nav d-flex flex-row w-100 justify-content-between">
            <li className="nav-item">
              <a className="nav-link" href="/digital-comics">
                <img src="/img/buy-comics-digital-comics.png" alt="" width="40" height="50" />
                Digital Comics
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/dc-merchandise">
                <img src="/img/buy-comics-merchandise.png" alt="" width="40" height="40" />
                DC Merchandise
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/subscription">
                <img src="/img/buy-comics-subscriptions.png" alt="" width="40" height="40" />
                Subscription
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/comicshoplocator">
                <img src="/img/buy-comics-shop-locator.png" alt="" width="30" height="44" />
                Comic Shop Locator
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/dc-power-visa">
                <img src="/img/buy-dc-power-visa.svg" alt="" width="40" height="40" />
                DC Power Visa
              </a>
            </li>
          </ul>
        </div>
      </div>  
    </main>
  )
}