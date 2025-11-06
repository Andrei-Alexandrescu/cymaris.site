function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      <header className="sticky top-0 z-40 backdrop-blur-md supports-[backdrop-filter]:bg-slate-900/70 bg-slate-900/80 border-b border-blue-600/40 shadow-lg shadow-blue-900/20">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center gap-4">
          <a href="#" className="shrink-0 inline-flex items-center transition-transform hover:scale-105">
            <img src="/cymaris-logo.jpeg" alt="Cymaris" className="h-11 w-auto object-contain drop-shadow-lg" />
          </a>
          <nav className="mx-auto">
            <ul className="flex items-center gap-10 text-blue-100 font-medium">
              <li><a href="#despre" className="hover:text-white transition-all duration-300 relative group">Despre<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span></a></li>
              <li><a href="#prezentare" className="hover:text-white transition-all duration-300 relative group">Prezentare<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span></a></li>
              <li><a href="#comunitate" className="hover:text-white transition-all duration-300 relative group">Comunitate<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span></a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-16 font-sans text-slate-100">
        <h2 className="mb-16 text-center text-3xl font-light text-blue-200 tracking-wide leading-relaxed">Producător de aplicații medicale</h2>
        <section id="despre" className="mb-20 scroll-mt-24 text-lg text-center leading-relaxed text-blue-100 max-w-4xl mx-auto">
          <p className="mb-6 text-xl leading-relaxed">Cymaris este o companie inovatoare care dezvoltă soluții digitale de vârf pentru domeniul medical, transformând modalitățile tradiționale de tratare și gestionare a sănătății prin tehnologie avansată.</p>
          <p className="mb-6 text-xl leading-relaxed">Misiunea noastră este să creăm instrumente care îmbunătățesc calitatea vieții pacienților și eficiența proceselor medicale, punând accent pe accesibilitate, siguranță și inovație.</p>
        </section>
        <section className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-slate-800/90 to-blue-900/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20 border border-blue-600/30 hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full group">
            <div className="flex justify-center mb-6">
              <img src="/aremia-logo.jpeg" alt="Aremia Logo" className="h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-110" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
              <div className="bg-teal-800 rounded-2xl p-6 hidden" style={{display: 'none'}}>
                <svg width="120" height="140" viewBox="0 0 120 140" className="mx-auto">
                  <defs><linearGradient id="aremia-gradient" gradientUnits="userSpaceOnUse" x1="60" y1="20" x2="95" y2="42"><stop offset="0%" style={{stopColor:"#0d9488", stopOpacity:1}} /><stop offset="50%" style={{stopColor:"#14b8a6", stopOpacity:1}} /><stop offset="100%" style={{stopColor:"#06b6d4", stopOpacity:1}} /></linearGradient></defs>
                  <path d="M 60 25 L 88 60 L 85 82 L 60 105 L 35 82 L 32 60 Z" fill="url(#aremia-gradient)"/>
                  <text x="60" y="74" fontSize="46" fontWeight="700" fill="white" textAnchor="middle" dominantBaseline="middle" fontFamily="system-ui" >A</text>
                  <circle cx="76" cy="48" r="4" fill="url(#aremia-gradient)"/>
                  <circle cx="88" cy="55" r="3" fill="url(#aremia-gradient)"/>
                  <circle cx="96" cy="45" r="3" fill="url(#aremia-gradient)"/>
                  <line x1="79" y1="50" x2="85" y2="53" stroke="url(#aremia-gradient)" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="90" y1="57" x2="94" y2="47" stroke="url(#aremia-gradient)" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-center mb-2 text-cyan-300">AREMIA</h3>
            <p className="text-center text-cyan-400 font-semibold mb-4"></p>
            <p className="mb-4 text-blue-100">Aremia este companion-ul inteligent al planului de tratament, o aplicație mobilă revoluționară care utilizează inteligenta artificială pentru a ghida pacienții prin tratamentul lor medical.</p>
            <p className="text-blue-200 mb-4">Cu funcții precum tracking inteligent al medicamentelor, răspunsuri personalizate la întrebări despre tratament și notificări programate, Aremia pune controlul în mâinile pacienților.</p>
            <div className="bg-cyan-800/40 text-cyan-200 border border-cyan-500/50 rounded-xl px-4 py-3 text-center font-semibold mt-auto backdrop-blur-sm transition-all duration-300 group-hover:bg-cyan-800/60 group-hover:border-cyan-400/70">Disponibilă în curând pe iOS și Android</div>
          </div>
          <div className="bg-gradient-to-br from-slate-800/90 to-blue-900/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 border border-blue-600/30 hover:border-blue-400/50 transition-all duration-300 flex flex-col h-full group">
            <div className="flex justify-center mb-6">
              <img src="/vitanora-logo2.jpeg" alt="Vitanora Logo" className="h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-110" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
              <div className="bg-gradient-to-br from-blue-700 to-indigo-600 rounded-2xl p-6 hidden" style={{display: 'none'}}>
                <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto">
                  <defs><linearGradient id="vinatora-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style={{stopColor:"#3b82f6", stopOpacity:1}} /><stop offset="100%" style={{stopColor:"#6366f1", stopOpacity:1}} /></linearGradient></defs>
                  <rect x="20" y="20" width="80" height="80" rx="8" fill="url(#vinatora-gradient)" opacity="0.2"/>
                  <line x1="60" y1="20" x2="60" y2="100" stroke="url(#vinatora-gradient)" strokeWidth="2"/>
                  <line x1="20" y1="60" x2="100" y2="60" stroke="url(#vinatora-gradient)" strokeWidth="2"/>
                  <line x1="40" y1="20" x2="40" y2="100" stroke="url(#vinatora-gradient)" strokeWidth="1.5" opacity="0.5"/>
                  <line x1="80" y1="20" x2="80" y2="100" stroke="url(#vinatora-gradient)" strokeWidth="1.5" opacity="0.5"/>
                  <line x1="20" y1="40" x2="100" y2="40" stroke="url(#vinatora-gradient)" strokeWidth="1.5" opacity="0.5"/>
                  <line x1="20" y1="80" x2="100" y2="80" stroke="url(#vinatora-gradient)" strokeWidth="1.5" opacity="0.5"/>
                  <circle cx="30" cy="30" r="6" fill="url(#vinatora-gradient)"/>
                  <circle cx="70" cy="30" r="6" fill="url(#vinatora-gradient)"/>
                  <circle cx="30" cy="70" r="6" fill="url(#vinatora-gradient)"/>
                  <circle cx="70" cy="70" r="6" fill="url(#vinatora-gradient)"/>
                  <circle cx="50" cy="50" r="8" fill="url(#vinatora-gradient)"/>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-center mb-4 text-blue-300">Vitanora</h3>
            <p className="mb-4 text-blue-100">Vitanora este un sistem inovator de medicină digitalizată care transformă modul în care sunt gestionate datele și procesele medicale în instituțiile de sănătate.</p>
            <p className="text-blue-200 mb-4">Cu arhitectură cloud sigură și integrare perfectă cu sistemele existente, Vitanora eficientizează fluxul de lucru medical, reducând erorile și timpul de procesare pentru o îngrijire de mai bună calitate.</p>
            <div className="bg-blue-800/40 text-blue-200 border border-blue-500/50 rounded-xl px-4 py-3 text-center font-semibold mt-auto backdrop-blur-sm transition-all duration-300 group-hover:bg-blue-800/60 group-hover:border-blue-400/70">În dezvoltare</div>
          </div>
        </section>
        <section id="prezentare" className="mt-20 pt-16 scroll-mt-24 border-t border-blue-600/40">
          <h3 className="text-3xl font-bold text-center mb-10 text-blue-200 tracking-tight">Prezentare la Conferință</h3>
          <div className="max-w-4xl mx-auto">
            <iframe className="w-full aspect-video rounded-2xl shadow-2xl border-2 border-blue-600/30 hover:border-blue-500/50 transition-all duration-300" src="https://www.youtube.com/embed/bMknfKXIFA8" title="React Tutorial" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
          </div>
        </section>
        <section id="comunitate" className="mt-28 scroll-mt-24">
          <h3 className="text-3xl font-bold text-center mb-10 text-blue-200 tracking-tight">Alătură-te Comunității</h3>
          <div className="flex flex-col items-center gap-8 max-w-md mx-auto">
            <div className="bg-white p-5 rounded-2xl shadow-2xl border-2 border-blue-600/20 hover:border-blue-500/40 transition-all duration-300 hover:scale-105">
              <img src="/CodQR.jpeg" alt="QR Code pentru Comunitatea WhatsApp Cymaris" className="w-64 h-64 object-contain rounded-lg" />
            </div>
            <p className="text-blue-100 text-center text-lg leading-relaxed">Scanează codul QR pentru a te alătura comunității noastre pe WhatsApp și a rămâne la curent cu cele mai recente noutăți despre Cymaris, Aremia și Vitanora.</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
