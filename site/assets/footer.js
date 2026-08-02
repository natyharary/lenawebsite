document.addEventListener('DOMContentLoaded', function () {
  var mount = document.getElementById('site-footer');
  if (!mount) return;
  mount.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <h4>LinLiArt</h4>
          <p class="small" style="color:#d9d0c4;">Realistic colored pencil animal art by Lena Trifonov. Science taught me how to observe. Research taught me patience. Art gave those qualities a new purpose.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="about.html">About</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="commissions.html">Commissions</a></li>
            <li><a href="pricing.html">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4>Guides</h4>
          <ul>
            <li><a href="process.html">How It Works</a></li>
            <li><a href="photo-guide.html">Photo Guide</a></li>
            <li><a href="care-framing.html">Care &amp; Framing</a></li>
            <li><a href="faq.html">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="[INSTAGRAM LINK]">Instagram</a></li>
            <li><a href="[FACEBOOK LINK]">Facebook</a></li>
            <li><a href="mailto:[BUSINESS EMAIL]">[BUSINESS EMAIL]</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 LinLiArt — Lena Trifonov. All artwork and images are original creations and protected by copyright.</span>
        <span><a href="terms.html">Terms &amp; Conditions</a> &nbsp;·&nbsp; <a href="privacy.html">Privacy Policy</a></span>
      </div>
    </div>
  `;
});
