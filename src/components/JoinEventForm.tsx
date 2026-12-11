"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/data/events";

const CAPACITY_BANDS = ["Moins de 50", "50 à 100", "100 à 200", "200 à 500", "Plus de 500"];
const MONTH_NAMES = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];
const YEARS = ["2026", "2027", "2028"];

export function JoinEventForm() {
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="join-confirmation" role="status" aria-live="polite">
        <strong>Merci pour ta proposition.</strong>
        <span>La réception des demandes sera bientôt activée. Pour nous transmettre ta proposition dès maintenant :</span>
        <a href="https://www.instagram.com/freebies.paris?bqrl=MXdoNG44eGR4bzY4cQ==" target="_blank" rel="noreferrer">Écris-nous sur Instagram ↗</a>
        <button type="button" onClick={() => setSubmitted(false)}>Modifier ma proposition</button>
      </div>
    );
  }

  return (
    <form className="join-form" onSubmit={handleSubmit}>
      <p className="form-intro">Présente-nous ton événement pour le faire apparaître dans le calendrier Freebies.</p>
      <div className="join-form-grid">
        <label>
          <span className="join-label">Nom de l’entreprise <b className="req-star">*</b></span>
          <input name="company" autoComplete="organization" required />
        </label>
        <label>
          <span className="join-label">Cadeau offert (gift) <b className="req-star">*</b></span>
          <input name="gift" placeholder="Ex. tote bag, échantillon…" required />
        </label>
        <div className="join-form-field">
          <p className="join-field-label">Capacité d’accueil <b className="req-star">*</b></p>
          <div className="join-cap-pills">
            {CAPACITY_BANDS.map((band, index) => (
              <span className="join-cap-pill" key={band}>
                <input type="radio" id={`capacity-${index}`} name="capacity" value={band} required />
                <label htmlFor={`capacity-${index}`}>{band}</label>
              </span>
            ))}
          </div>
        </div>
        <label>
          <span className="join-label">Catégorie <b className="req-star">*</b></span>
          <select name="category" value={category} onChange={(event) => setCategory(event.target.value)} required>
            <option value="" disabled>Choisir une catégorie</option>
            {CATEGORIES.map((c) => <option value={c} key={c}>{c}</option>)}
            <option value="Autre">Autre</option>
          </select>
          {category === "Autre" && (
            <input name="category-other" placeholder="Précise la catégorie…" required />
          )}
        </label>
        <div className="join-form-field">
          <p className="join-field-label">Date de l’événement <b className="req-star">*</b></p>
          <div className="join-date-row">
            <select name="day" defaultValue="" aria-label="Jour" required>
              <option value="" disabled>Jour</option>
              {Array.from({ length: 31 }, (_, index) => index + 1).map((day) => (
                <option value={day} key={day}>{day}</option>
              ))}
            </select>
            <select name="month" defaultValue="" aria-label="Mois" required>
              <option value="" disabled>Mois</option>
              {MONTH_NAMES.map((month, index) => (
                <option value={index + 1} key={month}>{month}</option>
              ))}
            </select>
            <select name="year" defaultValue="" aria-label="Année" required>
              <option value="" disabled>Année</option>
              {YEARS.map((year) => <option value={year} key={year}>{year}</option>)}
            </select>
          </div>
        </div>
        <label>
          <span className="join-label">Adresse <b className="req-star">*</b></span>
          <input name="address" autoComplete="street-address" placeholder="Numéro et rue, puis ville" required />
        </label>
        <label>
          <span className="join-label">Adresse e-mail <b className="req-star">*</b></span>
          <input name="email" type="email" autoComplete="email" placeholder="ex. rishan.surendra@freebies.fr" required />
        </label>
        <div className="join-form-field">
          <p className="join-field-label">Numéro de téléphone <b className="req-star">*</b></p>
          <span className="join-phone">
            <span aria-hidden="true">+33</span>
            <input name="phone" type="tel" autoComplete="tel-national" placeholder="6 12 34 56 78" required />
          </span>
        </div>
        <label className="join-form-wide">
          <span className="join-label">Description du projet / concept <b className="req-star">*</b></span>
          <textarea name="description" rows={5} placeholder="Raconte-nous le concept, le déroulé et ce que les visiteurs pourront découvrir…" required />
        </label>
      </div>
      <div className="join-form-actions">
        <span><b className="req-star">*</b> Champs obligatoires</span>
        <button type="submit">Proposer mon événement</button>
      </div>
    </form>
  );
}
