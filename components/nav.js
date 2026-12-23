class Nav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav>            
        <a class="nav-link home" href="index.html" title="Castles in the Air home page">CASTLES IN THE AIR</a>
        <a class="nav-link" href="about.html" title="About the book and its contents">ABOUT</a>
        <a class="nav-link" href="samples.html" title="Browse samples, extended commentaries, and supplements">SAMPLES AND EXTRAS</a>
        <a class="nav-link" href="buy.html" title="Buy the book from Lulu.com">BUY NOW</a>
      </nav>
    `;
  }
}
customElements.define('nav-header', Nav);