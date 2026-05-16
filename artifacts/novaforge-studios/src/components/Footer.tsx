export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-white/10 pt-16 pb-8 text-white/60">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center">
                <div className="w-2 h-2 bg-background rounded-sm" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">NovaForge</span>
            </a>
            <p className="mb-6 leading-relaxed">
              We design premium, fast, and conversion-focused websites that help businesses grow and look world-class online.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#process" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li>Business Websites</li>
              <li>Landing Pages</li>
              <li>E-commerce Stores</li>
              <li>Website Redesign</li>
              <li>SEO Optimization</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>WhatsApp: <a href="https://wa.me/14587870277" className="hover:text-cyan-400 transition-colors">+1 (458) 787-0277</a></li>
              <li>Instagram: <a href="https://www.instagram.com/novaforgestudios_?igsh=MWNvYjQ4dnJvcXlqbQ%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">@novaforgestudios_</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p>Copyright © {currentYear} NovaForge Studios. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
