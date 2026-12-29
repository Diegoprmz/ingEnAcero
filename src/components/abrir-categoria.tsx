"use client";

import { useEffect } from "react";

/** Abre la categoría que viene en la dirección (/catalogo#hogar...) y la lleva a la vista. */
export function AbrirCategoria() {
  useEffect(() => {
    const abrir = () => {
      const categoria = document.getElementById(location.hash.slice(1));
      if (!(categoria instanceof HTMLDetailsElement)) return;
      categoria.open = true;
      categoria.scrollIntoView();
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
  }, []);
  return null;
}
