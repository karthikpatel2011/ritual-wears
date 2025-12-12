import { useNavigate, useLocation } from "react-router-dom";
import { Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (href: string) => {
    if (href === "#") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          const element = document.querySelector(href);
          element?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(href);
    }
  };

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Shop", href: "/shop" },
    { name: "Story", href: "#story" },
    { name: "Contact", href: "#" },
  ];

  return (
    <footer id="footer" className="py-16 lg:py-20 border-t border-border bg-card/20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 items-start">
          {/* Logo */}
          <div className="flex flex-col gap-4">
            <span className="font-serif text-xl tracking-[0.2em] text-foreground">
              RITUAL WEARS
            </span>
            <p className="text-sm text-muted-foreground max-w-xs">
              Where ancient energy meets modern streetwear.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Social */}
          <div className="flex justify-start lg:justify-end gap-6">
            <a
              href="#"
              className="text-muted-foreground hover:text-accent transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={20} strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-accent transition-colors duration-300"
              aria-label="Twitter"
            >
              <Twitter size={20} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2024 Ritual Wears. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
