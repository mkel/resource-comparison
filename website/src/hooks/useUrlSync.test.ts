import { describe, it, expect } from 'vitest'
import { parseUrlParams, buildSearchString } from './useUrlSync'

describe('parseUrlParams', () => {
  it('returns empty object for empty search string', () => {
    expect(parseUrlParams('')).toEqual({})
  })

  it('parses metric param', () => {
    expect(parseUrlParams('?metric=energy_wh')).toEqual({ metric: 'energy_wh' })
    expect(parseUrlParams('?metric=water_l')).toEqual({ metric: 'water_l' })
  })

  it('ignores invalid metric', () => {
    expect(parseUrlParams('?metric=invalid')).toEqual({})
  })

  it('parses view param', () => {
    expect(parseUrlParams('?view=explorer')).toEqual({ view: 'explorer' })
    expect(parseUrlParams('?view=about')).toEqual({ view: 'about' })
  })

  it('ignores invalid view', () => {
    expect(parseUrlParams('?view=unknown')).toEqual({})
  })

  it('parses log param', () => {
    expect(parseUrlParams('?log=1')).toEqual({ logScale: true })
    expect(parseUrlParams('?log=0')).toEqual({ logScale: false })
  })

  it('parses cats param as array', () => {
    expect(parseUrlParams('?cats=llm_chat,transport')).toEqual({
      cats: ['llm_chat', 'transport'],
    })
  })

  it('keeps "no category selected" when a built URL is parsed again', () => {
    const search = buildSearchString(
      'co2e_g',
      'chart',
      false,
      new Set(),
      new Set(),
      new Set(['llm_chat', 'transport'])
    )
    expect(parseUrlParams(search)).toEqual({ cats: [] })
  })

  it('parses hidden param as array', () => {
    expect(parseUrlParams('?hidden=llm_light,drive_car')).toEqual({
      hidden: ['llm_light', 'drive_car'],
    })
  })

  it('parses multiple params together', () => {
    const result = parseUrlParams('?metric=energy_wh&view=explorer&log=1&cats=llm_chat&hidden=drive_car')
    expect(result).toEqual({
      metric: 'energy_wh',
      view: 'explorer',
      logScale: true,
      cats: ['llm_chat'],
      hidden: ['drive_car'],
    })
  })
})

describe('buildSearchString', () => {
  const allCats = new Set(['llm_chat', 'transport', 'food'])

  it('returns empty string for all defaults', () => {
    expect(buildSearchString('co2e_g', 'chart', false, allCats, new Set(), allCats)).toBe('')
  })

  it('includes metric when non-default', () => {
    const result = buildSearchString('energy_wh', 'chart', false, allCats, new Set(), allCats)
    expect(result).toContain('metric=energy_wh')
  })

  it('includes view when non-default', () => {
    const result = buildSearchString('co2e_g', 'about', false, allCats, new Set(), allCats)
    expect(result).toContain('view=about')
  })

  it('includes log=1 when logScale is true', () => {
    const result = buildSearchString('co2e_g', 'chart', true, allCats, new Set(), allCats)
    expect(result).toContain('log=1')
  })

  it('includes cats when not all categories selected', () => {
    const partial = new Set(['llm_chat'])
    const result = buildSearchString('co2e_g', 'chart', false, partial, new Set(), allCats)
    expect(result).toContain('cats=llm_chat')
  })

  it('omits cats when all categories selected', () => {
    const result = buildSearchString('co2e_g', 'chart', false, allCats, new Set(), allCats)
    expect(result).not.toContain('cats')
  })

  it('includes hidden when deselectedActivityIds is non-empty', () => {
    const result = buildSearchString('co2e_g', 'chart', false, allCats, new Set(['llm_light']), allCats)
    expect(result).toContain('hidden=llm_light')
  })

  it('sorts cats and hidden alphabetically for stable URLs', () => {
    const partial = new Set(['transport', 'llm_chat'])
    const result = buildSearchString('co2e_g', 'chart', false, partial, new Set(['z_act', 'a_act']), allCats)
    expect(result).toContain('cats=llm_chat%2Ctransport')
    expect(result).toContain('hidden=a_act%2Cz_act')
  })
})
