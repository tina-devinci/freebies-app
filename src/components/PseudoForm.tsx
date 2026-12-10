"use client";

import { useState } from "react";

interface PseudoFormProps {
  initial?: string;
  submitLabel?: string;
  onCancel?: () => void;
  onSubmit: (pseudo: string) => void;
}

export function PseudoForm({ initial = "", submitLabel = "C'est parti", onCancel, onSubmit }: PseudoFormProps) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="pseudo-form"
      onSubmit={(event) => {
        event.preventDefault();
        const pseudo = value.trim();
        if (pseudo.length < 2) {
          setError("Entre au moins 2 caractères.");
          return;
        }
        setError(null);
        onSubmit(pseudo);
      }}
    >
      <label htmlFor="pseudo-input">Ton nom</label>
      <input
        id="pseudo-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="ex. Léa, titi-du-9e…"
        maxLength={24}
        autoComplete="nickname"
      />
      <div className="pseudo-form-row">
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="pseudo-cancel" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
      {error
        ? <p className="pseudo-error" role="alert">{error}</p>
        : <p className="pseudo-hint">Enregistré sur cet appareil uniquement, sans mot de passe.</p>}
    </form>
  );
}