import Image from "next/image";

export function Hero() {
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-brand">Tjernstad Utvikling</p>
          <h1>Hei, jeg er Ole Tjernstad</h1>
          <p className="hero-lead">
            Elsikkerhetsingeniør til daglig og selvlært hobbyutvikler. Her viser
            jeg frem prosjekter jeg har jobbet med.
          </p>
          <nav className="hero-actions" aria-label="Innhold på forsiden">
            <a className="hero-button" href="#prosjekter">
              Se prosjektene
            </a>
            <a className="hero-link" href="#innlegg">
              Les innlegg
            </a>
          </nav>
        </div>
        <Image
          className="hero-photo"
          src="/images/me.webp"
          width={375}
          height={500}
          alt="Min datter og meg"
          priority
        />
      </div>
    </header>
  );
}
