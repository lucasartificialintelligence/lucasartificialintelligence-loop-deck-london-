"use client";
/** The success setting (1 Jan, review #8): silent by default. */
import { useEffect, useState } from "react";
import { readSuccess, SUCCESS_KEY, type Success } from "@/lib/success";

export default function SuccessSetting({ en }: { en: boolean }) {
  const [v, setV] = useState<Success>("ding");
  useEffect(() => setV(readSuccess()), []);
  const rows: [Success, string, string][] = en
    ? [["ding", "Ding and green (default)", "Quiet: a short sound and the line turns green."], ["nice", "A short «Nice»", "The ding, then one word."], ["off", "Nothing", "No sound at all; just green."]]
    : [["ding", "Ding y verde (por defecto)", "Discreto: un sonido corto y la frase en verde."], ["nice", "Un «Bien» corto", "El ding y una palabra."], ["off", "Nada", "Sin sonido; solo el verde."]];
  return (
    <fieldset className="card">
      <legend>
        <b>{en ? "When you get it right" : "Cuando aciertas"}</b>
      </legend>
      {rows.map(([k, label, line]) => (
        <label key={k} className="row">
          <input
            type="radio"
            name="success"
            checked={v === k}
            onChange={() => {
              setV(k);
              try {
                localStorage.setItem(SUCCESS_KEY, JSON.stringify(k));
              } catch {
                /* not kept */
              }
            }}
          />{" "}
          <b>{label}</b> <span className="muted small">{line}</span>
        </label>
      ))}
    </fieldset>
  );
}
