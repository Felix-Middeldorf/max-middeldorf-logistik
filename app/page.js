"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, Check, ChevronDown, ExternalLink, Linkedin,
  Mail, Menu, PackageCheck, Route, ShieldCheck, Sparkles, X
} from "lucide-react";

const services = [
  {
    n: "01",
    icon: Route,
    title: "Logistikstrategie",
    text: "Zielbilder, Roadmaps und belastbare Betriebskonzepte für komplexe Versorgungsstrukturen im Gesundheitswesen.",
    tags: ["Zielbild", "Netzwerkdesign", "Business Case"],
  },
  {
    n: "02",
    icon: PackageCheck,
    title: "Prozessoptimierung",
    text: "Material-, Transport- und Textilflüsse konsequent vom Bedarf her denken — messbar, pragmatisch und umsetzungsnah.",
    tags: ["Lean Logistics", "Materialfluss", "KPI-Systeme"],
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Resilienz & Versorgung",
    text: "Kritische Lieferketten absichern, Engpässe antizipieren und Organisationen auf Ausnahmesituationen vorbereiten.",
    tags: ["Risikoanalyse", "Notfallkonzepte", "Beschaffung"],
  },
];

const faqs = [
  ["Für welche Organisationen ist die Beratung gedacht?", "Für Kliniken, Klinikverbünde, Gesundheitsdienstleister und Unternehmen, die komplexe medizinische Versorgungs- und Logistikprozesse verbessern möchten."],
  ["Wie startet eine Zusammenarbeit?", "Mit einem unverbindlichen Erstgespräch. Darin werden Ausgangslage, Zielsetzung und ein sinnvoller Zuschnitt des Mandats geklärt."],
  ["Sind auch Impulsvorträge oder Workshops möglich?", "Ja. Themen und Format werden auf Anlass, Zielgruppe und Reifegrad Ihrer Organisation zugeschnitten."],
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Zur Startseite"><span>MM</span><b>MAX<br/>MIDDELDORF</b></a>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main id="top">
      <header>
        <Brand />
        <nav className={menu ? "open" : ""}>
          <a href="#expertise" onClick={() => setMenu(false)}>Expertise</a>
          <a href="#profil" onClick={() => setMenu(false)}>Profil</a>
          <a href="#ansatz" onClick={() => setMenu(false)}>Ansatz</a>
          <a href="#kontakt" className="nav-cta" onClick={() => setMenu(false)}>Erstgespräch <ArrowRight size={16}/></a>
        </nav>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label="Menü öffnen">{menu ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero">
        <div className="hero-bg"/>
        <div className="hero-content">
          <div className="eyebrow light"><span/> Logistik, die Versorgung möglich macht.</div>
          <h1>Komplexität<br/><em>beherrschbar</em> machen.</h1>
          <p>Strategische Beratung für Krankenhauslogistik, resiliente Lieferketten und operative Exzellenz.</p>
          <div className="hero-actions">
            <a href="#kontakt" className="btn primary">Projekt besprechen <ArrowRight size={18}/></a>
            <a href="#expertise" className="text-link">Expertise entdecken <ArrowDown size={17}/></a>
          </div>
        </div>
        <div className="hero-fact">
          <span>Fokus</span>
          <strong>Healthcare<br/>Logistics</strong>
          <small>Köln · deutschlandweit</small>
        </div>
      </section>

      <section className="intro" id="expertise">
        <div className="section-kicker">WIRKUNG STATT THEORIE</div>
        <div>
          <h2>Wenn jede Minute zählt,<br/>muss Logistik <em>funktionieren.</em></h2>
          <p className="lead">Krankenhauslogistik verbindet Menschen, Material und Prozesse in einem hochsensiblen System. Ich unterstütze Entscheider dabei, diese Systeme robuster, effizienter und zukunftsfähiger zu gestalten.</p>
        </div>
      </section>

      <section className="service-grid">
        {services.map((s) => {
          const Icon = s.icon;
          return <article className="service" key={s.n}>
            <div className="service-top"><span>{s.n}</span><Icon size={25}/></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
          </article>;
        })}
      </section>

      <section className="profile" id="profil">
        <div className="profile-visual">
          <div className="monogram">MM</div>
          <div className="quote">„Gute Logistik bleibt oft unsichtbar.<br/>Ihre Wirkung ist es nie.“</div>
          <div className="line-art"/>
        </div>
        <div className="profile-copy">
          <div className="eyebrow"><span/> Über Max Middeldorf</div>
          <h2>Erfahrung aus einem der anspruchsvollsten Logistikumfelder.</h2>
          <p>Als Prokurist und Leiter Logistik der MedUniServ GmbH verantwortet Max Middeldorf zentrale Logistikleistungen im Umfeld der Uniklinik Köln — von Material- und Transportlogistik bis zur sicheren Versorgung im laufenden Klinikbetrieb.</p>
          <div className="credentials">
            <div><strong>Prokurist</strong><span>MedUniServ GmbH</span></div>
            <div><strong>Leitung Logistik</strong><span>Uniklinik Köln</span></div>
            <div><strong>Fachautor & Referent</strong><span>Krankenhauslogistik</span></div>
          </div>
          <a className="source-link" href="https://www.uk-koeln.de/uniklinik-koeln/meduniserv-gmbh/logistik/" target="_blank" rel="noreferrer">Öffentliches Profil ansehen <ExternalLink size={15}/></a>
        </div>
      </section>

      <section className="proof">
        <div>
          <div className="section-kicker pale">FACHLICHER IMPULS</div>
          <h2>Praxiswissen, das<br/>weitergegeben wird.</h2>
        </div>
        <a className="publication" href="https://www.thieme-connect.com/products/ejournals/abstract/10.1055/a-2326-5234" target="_blank" rel="noreferrer">
          <span className="pub-type">Fachbeitrag · Klinik Einkauf · 2024</span>
          <h3>Poststelle im Krankenhaus: Auch im Digitalisierungszeitalter unverzichtbar</h3>
          <span className="authors">Max Middeldorf · Hubert Otten</span>
          <span className="circle"><ArrowRight/></span>
        </a>
      </section>

      <section className="approach" id="ansatz">
        <div className="approach-head">
          <div className="section-kicker">DER BERATUNGSANSATZ</div>
          <h2>Klar im Prozess.<br/><em>Konsequent</em> in der Umsetzung.</h2>
        </div>
        <div className="steps">
          {[
            ["01", "Verstehen", "Ziele, Engpässe und Rahmenbedingungen gemeinsam präzisieren."],
            ["02", "Verdichten", "Daten, Prozesse und Perspektiven zu einem klaren Bild verbinden."],
            ["03", "Gestalten", "Lösungen entwickeln, die zu Organisation und Betrieb passen."],
            ["04", "Verankern", "Umsetzung begleiten, Wirkung messen und Kompetenzen aufbauen."],
          ].map(([n,t,d]) => <div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}
        </div>
      </section>

      <section className="formats">
        <div>
          <div className="section-kicker pale">MÖGLICHE FORMATE</div>
          <h2>Passend zu Ihrer<br/>Herausforderung.</h2>
        </div>
        <div className="format-list">
          {["Strategische Standortbestimmung", "Management-Workshop", "Prozess- & Potenzialanalyse", "Impulsvortrag / Fachdialog"].map((f,i) =>
            <div key={f}><span>0{i+1}</span><strong>{f}</strong><ArrowRight/></div>
          )}
        </div>
      </section>

      <section className="faq">
        <div>
          <div className="section-kicker">GUT ZU WISSEN</div>
          <h2>Häufige Fragen.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([q,a],i) => <button key={q} onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className={openFaq === i ? "active" : ""}>
            <div><span>{q}</span><ChevronDown/></div>
            <p>{a}</p>
          </button>)}
        </div>
      </section>

      <section className="contact" id="kontakt">
        <div className="contact-glow"/>
        <div className="eyebrow light"><span/> Der erste Schritt</div>
        <h2>Lassen Sie uns über Ihre<br/><em>Logistik sprechen.</em></h2>
        <p>Ein gutes Gespräch schafft Klarheit. Schildern Sie kurz Ihre Herausforderung — unverbindlich und vertraulich.</p>
        <a className="btn white" href="mailto:max.middeldorf@meduniserv.de?subject=Anfrage%20Logistikberatung">Erstgespräch anfragen <Mail size={18}/></a>
        <div className="contact-meta"><span><Check size={15}/> Unverbindlich</span><span><Check size={15}/> Vertraulich</span><span><Check size={15}/> Persönlich</span></div>
      </section>

      <footer>
        <Brand/>
        <div className="footer-center">
          <p>Strategische Logistikberatung<br/>für das Gesundheitswesen.</p>
          <span>© {new Date().getFullYear()} Max Middeldorf</span>
        </div>
        <div className="footer-links">
          <a href="mailto:max.middeldorf@meduniserv.de"><Mail size={17}/> E-Mail</a>
          <a href="https://www.linkedin.com/in/max-middeldorf-5b3330141/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
        </div>
        <div className="disclaimer"><Sparkles size={14}/> Website-Entwurf: Beratungsleistungen und Verfügbarkeit sind vor Veröffentlichung persönlich zu bestätigen. Keine offizielle Website der Uniklinik Köln oder MedUniServ GmbH.</div>
      </footer>
    </main>
  );
}
