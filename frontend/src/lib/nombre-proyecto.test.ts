import { describe, expect, it } from 'vitest'
import { revisarNombreProyecto } from './nombre-proyecto'

describe('revisarNombreProyecto', () => {
  it('acepta un nombre en minúsculas con guiones relacionado con el encargo', () => {
    expect(revisarNombreProyecto('peluqueria-carlos', ['pelu'])).toEqual({ relacionado: true, formatoValido: true })
  })
  it('detecta mayúsculas aunque esté relacionado', () => {
    expect(revisarNombreProyecto('peluqueriaCarlos', ['pelu'])).toEqual({ relacionado: true, formatoValido: false })
  })
  it('ignora tildes al buscar la relación', () => {
    expect(revisarNombreProyecto('frutería', ['fruteria']).relacionado).toBe(true)
  })
  it('rechaza nombres sin relación o con espacios', () => {
    expect(revisarNombreProyecto('mi-app', ['pelu']).relacionado).toBe(false)
    expect(revisarNombreProyecto('pelu carlos', ['pelu']).formatoValido).toBe(false)
  })
})
