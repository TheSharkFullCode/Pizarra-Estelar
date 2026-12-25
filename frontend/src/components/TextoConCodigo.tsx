// Texto con trozos de código entre comillas invertidas: los pinta como código, sin las comillas.
export function TextoConCodigo({ texto }: { texto: string }) {
  return texto.split(/`([^`]+)`/).map((t, i) => (i % 2 ? <code key={i} className="codigo-suelto">{t}</code> : t))
}
