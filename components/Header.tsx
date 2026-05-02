import { navLinks } from "./site-data";

export function Header() {
  return (
    <header className="topbar">
      <nav className="container nav" aria-label="主导航">
        <a className="brand" href="#" aria-label="爪爪焕新 Pet Spa 首页">
          <span className="brand-mark">爪</span>
          <span>爪爪焕新 Pet Spa</span>
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="pill-button" href="#contact">
          预约洗护
        </a>
      </nav>
    </header>
  );
}
