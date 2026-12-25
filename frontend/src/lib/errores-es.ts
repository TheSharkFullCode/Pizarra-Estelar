// Traduce los errores de JavaScript más comunes a una frase que diga qué mirar.
const TRADUCCIONES: [RegExp, string][] = [
  [/^(.+) is not defined$/, '«$1» no existe. Mira si está bien escrito y si lo has creado o importado antes'],
  [/^Assignment to constant variable\.?$/, 'Estás cambiando una const. Si el valor tiene que cambiar, créala con let'],
  [/^Cannot read propert(?:y|ies) of (undefined|null) \(reading '(.+)'\)$/, 'Intentas leer «$2» de algo que es $1'],
  [/^Cannot set propert(?:y|ies) of (undefined|null) \(setting '(.+)'\)$/, 'Intentas cambiar «$2» de algo que es $1: el elemento no se ha encontrado'],
  [/^(.+) is not a function$/, '«$1» no es una función'],
  [/^(.+) is not iterable$/, '«$1» no se puede recorrer: tiene que ser una lista'],
  [/^Identifier '(.+)' has already been declared$/, '«$1» ya está creada más arriba. Usa otro nombre o cámbiala sin volver a poner const o let'],
  [/^Unterminated string constant|^Unterminated string/, 'Falta cerrar unas comillas'],
  [/^Unterminated template/, 'Falta cerrar un texto con comilla invertida (`)'],
  [/^Unterminated JSX contents/, 'Falta cerrar una etiqueta'],
  [/^Expected corresponding (?:JSX )?closing tag/, 'Hay una etiqueta sin cerrar o mal cerrada'],
  [/^'return' outside of function/, 'Hay un return fuera de una función. Mira si has cerrado la llave antes de tiempo'],
  [/^Unexpected (end of input|token)/, 'Hay algo que no encaja. Mira si falta o sobra un paréntesis, una llave, una coma o unas comillas'],
  [/^Element type is invalid/, 'Uno de los componentes que pintas no existe o no se ha exportado'],
  [/^Maximum call stack size exceeded/, 'Una función se llama a sí misma sin parar'],
  [/^Too many re-renders/, 'El componente se repinta sin parar. Mira si llamas a la función en onClick en vez de pasarla'],
]

export function enEspanol(mensaje: string): string {
  const limpio = mensaje.replace(/^Error transforming [^:]*: /, '').replace(/^(Syntax|Reference|Type|Range)?Error: /, '').replace(/\s*\(\d+:\d+\)\.?$/, '').trim()
  for (const [patron, frase] of TRADUCCIONES) {
    const m = patron.exec(limpio)
    if (m) return frase.replace(/\$(\d)/g, (_t, n: string) => m[Number(n)] ?? '')
  }
  return limpio
}
