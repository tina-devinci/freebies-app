"use client";

import { useState } from "react";

interface PseudoFormProps {
  initial?: string;
  submitLabel?: string;
  onSubmit: (pseudo: string) => void;
}

export function PseudoForm({ initial = "", submitLabel = "C'est parti", onSubmit }: PseudoFormProps) {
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
      <label htmlFor="pseudo-input">Ton nom ou pseudo</label>
      <div className="pseudo-form-row">
        <input
          id="pseudo-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="ex. Léa, titi-du-9e…"
          maxLength={24}
          autoComplete="nickname"
        />
        <button type="submit">{submitLabel}</button>
      </div>
      {error
        ? <p className="pseudo-error" role="alert">{error}</p>
        : <p className="pseudo-hint">Enregistré sur cet appareil uniquement, sans mot de passe.</p>}
    </form>
  );
}