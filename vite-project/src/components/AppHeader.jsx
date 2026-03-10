export default function AppHeader(){


  return (
    <header> 
      <nav className="navHeader container d-flex align-items-center justify-content-between">

        {/* Logo */}
        <img src="/img/dc-logo.png" className="imgHeader" alt="DC Logo" />

        {/* Menu */}
        <ul className="d-flex gap-4 list-unstyled m-0">
          <li><a href="#">Characters</a></li>
          <li><a href="#">Comics</a></li>
          <li><a href="#">Movies</a></li>
          <li><a href="#">TV</a></li>
          <li><a href="#">Games</a></li>
          <li><a href="#">Collectibles</a></li>
          <li><a href="#">Videos</a></li>
          <li><a href="#">Fans</a></li>
          <li><a href="#">News</a></li>
          <li><a href="#">Shop</a></li>
        </ul>

      </nav>
    </header>
  )
}