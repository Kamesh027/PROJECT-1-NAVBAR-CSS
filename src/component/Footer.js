export default function Footer() {
  return (
    <footer className="bg-cream border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-display font-extrabold text-xl mb-3">Aleena Rais</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              India's most comprehensive English Speaking Course. Helping students speak English boldly since 2018.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Navigate</h4>
            <ul className="space-y-2">
              <li><a href="#curriculum" className="text-muted-foreground hover:text-coral text-sm">Curriculum</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-coral text-sm">About</a></li>
              <li><a href="#reviews" className="text-muted-foreground hover:text-coral text-sm">Reviews</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-coral text-sm">Pricing</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-coral text-sm">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@aleenarais.com</li>
              <li>Instagram: @aleenarais</li>
              <li>YouTube: Aleena Rais</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 Aleena Rais English Course. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
