"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Header from "@/components/Header";
import { PROJECT } from "@/lib/data";
import { apiRequest } from "@/lib/api";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const transition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

function ArrowUpRight() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>;
}
function PinIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}
function PhoneIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5 9.3 7l-1.7 2.2a15 15 0 0 0 7.2 7.2l2.2-1.7 3.5 2.7-.9 3.1c-.2.7-.9 1.1-1.6 1C9.7 18.3 5.7 14.3 4.5 6c-.1-.7.3-1.4 1-1.6l1.1-.9Z" /></svg>
}
function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
}

export default function ContactPage() {
  const reduceMotion = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "Demande d'information", message: "" });

  const animate = (delay = 0) => reduceMotion
    ? {}
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.18 }, variants: reveal, transition: { ...transition, delay } };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true); setError(""); setSent(false);
    try {
      await apiRequest("/contact", {
        method: "POST",
        body: JSON.stringify({
          name: form.name, phone: form.phone, email: form.email,
          subject: form.subject, message: form.message,
        }),
      });
      setSent(true);
      setForm({ name: "", phone: "", email: "", subject: "Demande d'information", message: "" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Impossible d'envoyer votre demande. Vérifiez la connexion au serveur.");
    } finally { setSending(false); }
  }

  return (
    <main className="contact-page">
      <Header
        links={[
          { href: "/", label: "Accueil" },
          { href: "/#promotions", label: "Nos résidences" },
          { href: "/residences/bir-el-djir", label: "Bir El Djir" },
          { href: "/residences/elmordjane", label: "El Mordjane" },
        ]}
        contactHref="#contact-form"
      />

      <section className="contact-hero">
        <div className="contact-hero__image" />
        <div className="contact-hero__veil" />
        <div className="contact-shell contact-hero__inner">
          <motion.div {...animate(0.05)} className="contact-hero__copy">
            <span className="contact-kicker"><i /> B.E.T Raba Djilali · Oran</span>
            <h1>Parlons de<br /><em>votre projet.</em></h1>
            <p>Une question sur nos résidences, un besoin d’accompagnement ou une demande d’information ? Notre équipe est à votre écoute.</p>
            <a className="contact-scroll" href="#contact-form">Démarrer la conversation <span>↓</span></a>
          </motion.div>
          <motion.div {...animate(0.22)} className="contact-hero__note">
            <span className="contact-hero__note-line" />
            <span>Architecture · Promotion immobilière</span>
            <strong>Construire<br />avec vision.</strong>
          </motion.div>
          <div className="contact-hero__index">01 <span>/</span> CONTACT</div>
        </div>
      </section>

      <section className="contact-intro">
        <div className="contact-shell contact-intro__grid">
          <motion.div {...animate()}>
            <span className="contact-overline">Restons en contact</span>
            <h2>Le bon échange<br /><em>commence ici.</em></h2>
          </motion.div>
          <motion.p {...animate(0.12)}>
            Pour toute demande concernant nos opérations immobilières ou notre activité de maîtrise d’œuvre, contactez directement le bureau. Nous prendrons le temps d’étudier votre demande et de vous orienter.
          </motion.p>
        </div>
      </section>

      <section className="contact-main" id="contact-form">
        <div className="contact-shell contact-main__grid">
          <motion.aside {...animate()} className="contact-details">
            <span className="contact-overline contact-overline--light">Coordonnées</span>
            <h2>À votre<br /><em>écoute.</em></h2>
            <p className="contact-details__lead">Retrouvez-nous à Bir El Djir, dans la wilaya d’Oran.</p>

            <a className="contact-detail" href={`tel:${PROJECT.telHref}`}>
              <span className="contact-detail__icon"><PhoneIcon /></span>
              <span><small>Téléphone</small><strong>{PROJECT.tel}</strong></span>
              <b><ArrowUpRight /></b>
            </a>
            <a className="contact-detail" href={`mailto:${PROJECT.email}`}>
              <span className="contact-detail__icon"><MailIcon /></span>
              <span><small>E-mail</small><strong>{PROJECT.email}</strong></span>
              <b><ArrowUpRight /></b>
            </a>
            <div className="contact-detail contact-detail--address">
              <span className="contact-detail__icon"><PinIcon /></span>
              <span><small>Adresse</small><strong>{PROJECT.adresse}<br />{PROJECT.commune}</strong></span>
            </div>

            <div className="contact-social-note">
              <span className="contact-social-note__line" />
              <p>Architecte agréé<br /><strong>B.E.T Raba Djilali</strong><br />Agrément {PROJECT.agrement}</p>
            </div>
          </motion.aside>

          <motion.div {...animate(0.12)} className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="contact-overline">Écrivez-nous</span>
              <h2>Décrivez-nous<br />votre <em>demande.</em></h2>
              <p>Remplissez les champs ci-dessous. Votre demande sera enregistrée directement dans notre base de données.</p>
            </div>

            <form className="premium-form" onSubmit={handleSubmit}>
              <div className="premium-form__row">
                <label>Nom complet <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Votre nom" autoComplete="name" /></label>
                <label>Téléphone <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+213 ..." autoComplete="tel" /></label>
              </div>
              <label>Adresse e-mail <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="nom@exemple.com" autoComplete="email" /></label>
              <label>Objet
                <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                  <option>Demande d'information</option>
                  <option>Disponibilité d'un logement</option>
                  <option>Demande professionnelle</option>
                  <option>Autre demande</option>
                </select>
              </label>
              <label>Votre message <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Expliquez-nous votre besoin..." /></label>
              <div className="premium-form__bottom">
                <span>Les champs marqués sont nécessaires.</span>
                <button type="submit" disabled={sending}>{sending ? "Envoi en cours…" : "Envoyer la demande"} <ArrowUpRight /></button>
              </div>
              {sent && <p className="form-feedback" role="status">Votre demande a bien été enregistrée. Notre équipe vous contactera prochainement.</p>}
              {error && <p className="form-feedback" role="alert" style={{color:"#b42318"}}>{error}</p>}
            </form>
          </motion.div>
        </div>
      </section>

      <section className="contact-location">
        <div className="contact-shell contact-location__top">
          <div><span className="contact-overline">Nous trouver</span><h2>Au cœur de<br /><em>Bir El Djir.</em></h2></div>
          <p>{PROJECT.adresse}<br />{PROJECT.commune}</p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${PROJECT.adresse}, ${PROJECT.commune}, Algérie`)}`} target="_blank" rel="noreferrer">Ouvrir dans Google Maps <ArrowUpRight /></a>
        </div>
        <div className="contact-map">
          <iframe
            title="Localisation de B.E.T Raba Djilali à Bir El Djir, Oran"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`Bir El Djir, Oran, Algérie`)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="contact-map__label"><PinIcon /><span>B.E.T Raba Djilali<small>Bir El Djir — Oran</small></span></div>
        </div>
      </section>

      <footer className="contact-footer">
        <div className="contact-shell contact-footer__inner">
          <Link href="/" className="contact-footer__brand">B.E.T <span>RABA DJILALI</span></Link>
          <p>Architecture · Promotion immobilière · Oran</p>
          <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Retour en haut ↑</a>
        </div>
      </footer>

      <style jsx global>{`
        .contact-page{--c-ink:#171916;--c-muted:#a8aaa1;--c-gold:#c9a66b;--c-paper:#f4f2ed;background:#f4f2ed;color:#171916;overflow:hidden}
        .contact-shell{width:min(1200px,calc(100% - 64px));margin:0 auto}
        .contact-hero{height:min(850px,100svh);min-height:690px;position:relative;background:#171916;color:#fff;display:flex;align-items:stretch;overflow:hidden}
        .contact-hero__image{position:absolute;inset:0;background-image:url('/images/hero-facade.jpg');background-size:cover;background-position:center 42%;transform:scale(1.04);animation:contactKenburns 18s ease-in-out infinite alternate}
        .contact-hero__veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,16,14,.91) 0%,rgba(12,16,14,.72) 48%,rgba(12,16,14,.28) 100%),linear-gradient(0deg,rgba(12,16,14,.58),transparent 60%)}
        .contact-hero__inner{position:relative;display:flex;align-items:center;justify-content:space-between;padding-top:80px}
        .contact-hero__copy{max-width:730px;padding-bottom:24px}
        .contact-kicker,.contact-overline{font-size:10px;letter-spacing:.25em;text-transform:uppercase;font-weight:700;color:var(--c-gold);display:inline-flex;align-items:center;gap:12px}
        .contact-kicker i{width:7px;height:7px;border-radius:50%;background:var(--c-gold);box-shadow:0 0 0 5px #c9a66b22}
        .contact-hero h1{font-size:clamp(58px,8.2vw,112px);font-weight:300;line-height:.98;letter-spacing:-.065em;margin:32px 0 26px}
        .contact-hero h1 em,.contact-intro h2 em,.contact-details h2 em,.contact-form-heading h2 em,.contact-location h2 em{font-family:Georgia,serif;font-weight:400;color:var(--c-gold);letter-spacing:-.055em}
        .contact-hero__copy>p{max-width:500px;color:#d1d3cc;font-size:16px;line-height:1.85}
        .contact-scroll{margin-top:46px;display:inline-flex;align-items:center;gap:22px;font-size:10px;letter-spacing:.17em;text-transform:uppercase;border-bottom:1px solid #ffffff70;padding-bottom:13px}
        .contact-scroll span{font-size:20px;color:var(--c-gold);transition:transform .3s}.contact-scroll:hover span{transform:translateY(5px)}
        .contact-hero__note{align-self:flex-end;margin-bottom:100px;display:flex;flex-direction:column;gap:18px;max-width:190px;text-transform:uppercase;letter-spacing:.13em;font-size:9px;color:#d5d6cf}
        .contact-hero__note-line{height:1px;width:54px;background:var(--c-gold)}
        .contact-hero__note strong{font-size:24px;line-height:1.2;letter-spacing:-.02em;color:#fff;font-weight:400}
        .contact-hero__index{position:absolute;bottom:38px;left:0;font-size:10px;letter-spacing:.2em;color:#fff9}.contact-hero__index span{color:var(--c-gold);padding:0 9px}
        .contact-intro{padding:125px 0 115px;background:var(--c-paper)}
        .contact-intro__grid{display:grid;grid-template-columns:1fr 1fr;gap:10%;align-items:end}
        .contact-overline{margin-bottom:25px}
        .contact-intro h2,.contact-details h2,.contact-form-heading h2,.contact-location h2{font-size:clamp(42px,5.5vw,70px);line-height:1.03;letter-spacing:-.06em;font-weight:300}
        .contact-intro h2 em,.contact-location h2 em{color:#a98752}
        .contact-intro__grid>p{max-width:490px;color:#696b64;font-size:16px;line-height:1.95;padding-bottom:7px}
        .contact-main{background:#1b201c;color:#fff;padding:112px 0 120px;position:relative}
        .contact-main:before{content:"";position:absolute;top:0;right:0;width:38%;height:100%;background:linear-gradient(135deg,#ffffff08,transparent 55%);pointer-events:none}
        .contact-main__grid{position:relative;display:grid;grid-template-columns:.78fr 1.22fr;gap:10%;align-items:start}
        .contact-overline--light{color:var(--c-gold)}
        .contact-details h2{font-size:clamp(48px,6vw,76px);margin-bottom:25px}
        .contact-details__lead{color:#aeb3aa;line-height:1.8;max-width:300px;margin-bottom:45px}
        .contact-detail{display:grid;grid-template-columns:44px 1fr 18px;gap:15px;align-items:center;padding:20px 0;border-top:1px solid #ffffff20;transition:padding .3s,color .3s}
        .contact-detail:hover{padding-left:8px;color:var(--c-gold)}
        .contact-detail__icon{width:42px;height:42px;border:1px solid #ffffff2b;border-radius:50%;display:grid;place-items:center;color:var(--c-gold)}
        .contact-detail svg,.contact-map__label svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
        .contact-detail small{display:block;color:#92998e;font-size:9px;letter-spacing:.18em;text-transform:uppercase;margin-bottom:5px}
        .contact-detail strong{font-size:14px;font-weight:500;line-height:1.7;overflow-wrap:anywhere}
        .contact-detail>b svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.5}
        .contact-detail--address{border-bottom:1px solid #ffffff20}
        .contact-social-note{display:flex;gap:18px;align-items:flex-start;margin-top:50px;color:#9da39a;font-size:12px;line-height:1.9}
        .contact-social-note__line{width:34px;height:1px;background:var(--c-gold);margin-top:10px;flex:none}
        .contact-social-note strong{color:#fff;font-weight:500}
        .contact-form-panel{background:#f6f4ef;color:#1b201c;padding:clamp(30px,5vw,64px)}
        .contact-form-heading h2{font-size:clamp(38px,4.5vw,58px);margin-bottom:17px}
        .contact-form-heading h2 em{color:#a98752}
        .contact-form-heading>p{color:#777970;line-height:1.8;font-size:13px;max-width:470px;margin-bottom:35px}
        .premium-form{display:grid;gap:23px}
        .premium-form__row{display:grid;grid-template-columns:1fr 1fr;gap:18px}
        .premium-form label{display:grid;gap:10px;color:#555a51;font-size:9px;letter-spacing:.16em;text-transform:uppercase;font-weight:700}
        .premium-form input,.premium-form textarea,.premium-form select{width:100%;border:0;border-bottom:1px solid #d8d5cc;background:transparent;border-radius:0;padding:12px 0;color:#20241f;font-family:inherit;font-size:14px;line-height:1.5;letter-spacing:0;outline:none;resize:vertical;transition:border-color .25s}
        .premium-form input:focus,.premium-form textarea:focus,.premium-form select:focus{border-color:#a98752}
        .premium-form input::placeholder,.premium-form textarea::placeholder{color:#aaa99f}
        .premium-form select{cursor:pointer}
        .premium-form__bottom{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:8px}
        .premium-form__bottom>span{font-size:10px;color:#8b8c83}
        .premium-form button{border:0;background:#1b201c;color:#fff;padding:17px 21px;display:inline-flex;align-items:center;gap:28px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background .3s,transform .3s}
        .premium-form button:hover{background:#a98752;transform:translateY(-3px)}
        .premium-form button:disabled{opacity:.6;cursor:wait;transform:none}
        .premium-form button svg,.contact-location__top>a svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.5}
        .form-feedback{font-size:12px;color:#6d754f;line-height:1.6}
        .contact-location{background:#eeece6;padding:105px 0 0}
        .contact-location__top{display:grid;grid-template-columns:1fr 1fr auto;align-items:end;gap:35px;padding-bottom:45px}
        .contact-location h2{font-size:clamp(42px,5vw,62px)}
        .contact-location__top>p{font-size:13px;line-height:1.9;color:#6f716a}
        .contact-location__top>a{display:inline-flex;gap:13px;align-items:center;border-bottom:1px solid #a98752;padding-bottom:10px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
        .contact-map{height:430px;position:relative;background:#d8d6cf}
        .contact-map iframe{width:100%;height:100%;border:0;filter:grayscale(.8) contrast(.9)}
        .contact-map__label{position:absolute;left:max(32px,calc((100% - 1200px)/2));bottom:28px;background:#1b201c;color:#fff;padding:17px 22px;display:flex;gap:13px;align-items:center;box-shadow:0 12px 40px #0002}
        .contact-map__label>svg{color:var(--c-gold)}.contact-map__label span{font-size:12px}.contact-map__label small{display:block;color:#aeb3aa;font-size:10px;margin-top:4px}
        .contact-footer{background:#151915;color:#a2a79e;padding:27px 0}
        .contact-footer__inner{display:flex;align-items:center;justify-content:space-between;gap:20px}
        .contact-footer__brand{font-size:13px;letter-spacing:.2em;color:#fff}.contact-footer__brand span{font-weight:300}
        .contact-footer p,.contact-footer__inner>a:last-child{font-size:9px;letter-spacing:.13em;text-transform:uppercase}
        .contact-footer__inner>a:last-child:hover{color:var(--c-gold)}
        @keyframes contactKenburns{from{transform:scale(1.04) translateX(0)}to{transform:scale(1.12) translateX(-1.2%)}}
        @media(max-width:900px){.contact-hero{min-height:690px;height:85svh}.contact-hero__note{display:none}.contact-intro__grid,.contact-main__grid{grid-template-columns:1fr;gap:48px}.contact-intro{padding:85px 0}.contact-main{padding:82px 0}.contact-details{max-width:560px}.contact-location__top{grid-template-columns:1fr 1fr}.contact-location__top>a{grid-column:1/-1;justify-self:start}}
        @media(max-width:600px){.contact-shell{width:calc(100% - 40px)}.contact-hero{min-height:650px;height:90svh}.contact-hero__inner{padding-top:70px}.contact-hero h1{font-size:clamp(53px,15vw,76px)}.contact-hero__copy>p{font-size:14px}.contact-hero__index{bottom:25px}.contact-intro{padding:72px 0}.contact-intro__grid>p{font-size:14px}.contact-main{padding:70px 0}.contact-form-panel{padding:28px 21px}.premium-form__row{grid-template-columns:1fr;gap:23px}.premium-form__bottom{align-items:flex-start;flex-direction:column}.premium-form button{width:100%;justify-content:space-between}.contact-location{padding-top:75px}.contact-location__top{grid-template-columns:1fr;gap:22px;padding-bottom:30px}.contact-map{height:340px}.contact-map__label{left:15px;bottom:15px}.contact-footer__inner{align-items:flex-start;flex-direction:column}.contact-footer p{order:3}}
        @media(prefers-reduced-motion:reduce){.contact-hero__image{animation:none}}
      `}</style>
    </main>
  );
}
