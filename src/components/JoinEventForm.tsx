"use client";

import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/data/events";

export function JoinEventForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="join-confirmation" role="status" aria-live="polite">
        <strong>Merci pour ta proposition.</strong>
        <span>La réception des demandes sera bientôt activée. Pour nous transmettre ta proposition dès maintenant :</span>
        <a href="https://www.instagram.com/freebies.paris/" target="_blank" rel="noreferrer">Écris-nous sur Instagram ↗</a>
        <button type="button" onClick={() => setSubmitted(false)}>Modifier ma proposition</button>
      </div>
    );
  }

  return (
    <form className="join-form" onSubmit={handleSubmit}>
      <p className="form-intro">Présente-nous ton événement pour le faire apparaître dans le calendrier Freebies.</p>
      <div className="join-form-grid">
        <label>
          Nom de l’entreprise <span>*</span>
          <input name="company" autoComplete="organization" required />
        </label>
        <label>
          Cadeau offert (gift) <span>*</span>
          <input name="gift" placeholder="Ex. tote bag, échantillon…" required />
        </label>
        <label>
          Capacité d’accueil <span>*</span>
          <input name="capacity" type="number" min="1" inputMode="numeric" placeholder="Nombre de personnes" required />
        </label>
        <label>
          Catégorie <span>*</span>
          <select name="category" defaultValue="" required>
            <option value="" disabled>Choisir une catégorie</option>
            {CATEGORIES.map((category) => <option value={category} key={category}>{category}</option>)}
          </select>
        </label>
        <label>
          Date de l’événement <span>*</span>
          <input name="date" type="date" required />
        </label>
        <label>
          Lieu et adresse <span>*</span>
          <input name="address" autoComplete="street-address" placeholder="Adresse, ville" required />
        </label>
        <label>
          Adresse e-mail <span>*</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Numéro de téléphone <span>*</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label className="join-form-wide">
          Description du projet / concept <span>*</span>
          <textarea name="description" rows={5} placeholder="Raconte-nous le concept, le déroulé et ce que les visiteurs pourront découvrir…" required />
        </label>
      </div>
      <div className="join-form-actions">
        <span>* Champs obligatoires</span>
        <button type="submit">Proposer mon événement <span aria-hidden="true">→</span></button>
      </div>
    </form>
  );
}
