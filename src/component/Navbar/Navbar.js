import React, { useState } from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMobile, setMobile] = useState(false);
  
  return (
    <nav className="fixed top-12 sm:top-14 left-0 right-0 z-40 bg-cream/80 backdrop-blur-xl border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 h-16">
        <Link to="/" className="font-display font-extrabold text-xl sm:text-2xl text-foreground">
          Aleena Rais
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li><a href="#curriculum" className="text-sm font-medium text-muted-foreground hover:text-coral transition-colors">Curriculum</a></li>
          <li><a href="#about" className="text-sm font-medium text-muted-foreground hover:text-coral transition-colors">About</a></li>
          <li><a href="#reviews" className="text-sm font-medium text-muted-foreground hover:text-coral transition-colors">Reviews</a></li>
          <li><a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-coral transition-colors">Pricing</a></li>
          <li><a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-coral transition-colors">FAQ</a></li>
        </ul>

        <a
          href="https://superprofile.bio/vp/english-speaking-course-321?checkout=true"
          className="hidden md:inline-flex bg-black text-yellow-400 font-black rounded-full px-5 py-2 text-sm hover:bg-foreground hover:text-cream transition-colors"
        >
          Enroll ₹299
        </a>

        <button
          className="md:hidden p-2"
          onClick={() => setMobile(!isMobile)}
          aria-label="Toggle menu"
        >
          {isMobile ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </div>

      {isMobile && (
        <div className="md:hidden bg-cream border-t border-border">
          <ul className="flex flex-col px-4 py-4 gap-4">
            <li><a href="#curriculum" className="text-base font-medium text-foreground hover:text-coral" onClick={() => setMobile(false)}>Curriculum</a></li>
            <li><a href="#about" className="text-base font-medium text-foreground hover:text-coral" onClick={() => setMobile(false)}>About</a></li>
            <li><a href="#reviews" className="text-base font-medium text-foreground hover:text-coral" onClick={() => setMobile(false)}>Reviews</a></li>
            <li><a href="#pricing" className="text-base font-medium text-foreground hover:text-coral" onClick={() => setMobile(false)}>Pricing</a></li>
            <li><a href="#faq" className="text-base font-medium text-foreground hover:text-coral" onClick={() => setMobile(false)}>FAQ</a></li>
            <li>
              <a
                href="https://superprofile.bio/vp/english-speaking-course-321?checkout=true"
                className="inline-flex justify-center bg-black text-yellow-400 font-black rounded-full px-5 py-3 text-sm"
                onClick={() => setMobile(false)}
              >
                Enroll ₹299
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
