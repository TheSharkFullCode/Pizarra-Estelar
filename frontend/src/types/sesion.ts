// Tipos de la sesión y del estado de guardado en la nube.

export interface Usuario { id: string; email: string }
export type EstadoNube = 'local' | 'sincronizando' | 'al-dia' | 'error'
