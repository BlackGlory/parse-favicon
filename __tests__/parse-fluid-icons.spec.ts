import { describe, test, expect, afterAll } from 'vitest'
import { parseFluidIcons } from '@src/parse-fluid-icons.js'
import { TextParser } from '@utils/text-parser.js'

const textParser = new TextParser()
afterAll(() => textParser.dispose())

describe('parseFluidIcons', () => {
  test('basic', () => {
    const html = `
      <link rel="fluid-icon" href>
      <link rel="fluid-icon" href="path/to/icon.png">
    `

    const result = parseFluidIcons(textParser, html)

    expect(result).toMatchObject([
      {
        url: 'path/to/icon.png'
      , reference: 'fluid-icon'
      , type: null
      , size: null
      }
    ])
  })

  test('type', () => {
    const html = `
      <link rel="fluid-icon" type href="path/to/icon-1.png">
      <link rel="fluid-icon" type="image/png" href="path/to/icon-2.png">
    `

    const result = parseFluidIcons(textParser, html)

    expect(result).toMatchObject([
      {
        url: 'path/to/icon-1.png'
      , reference: 'fluid-icon'
      , type: null
      , size: null
      }
    , {
        url: 'path/to/icon-2.png'
      , reference: 'fluid-icon'
      , type: 'image/png'
      , size: null
      }
    ])
  })

  test('size', () => {
    const html = `
      <link rel="fluid-icon" sizes href="path/to/icon-1.png">
      <link rel="fluid-icon" sizes="size" href="path/to/icon-2.png">
      <link rel="fluid-icon" sizes="128x128" href="path/to/icon-3.png">
      <link rel="fluid-icon" sizes="128x128 256x256" href="path/to/icon-4.png">
    `

    const result = parseFluidIcons(textParser, html)

    expect(result).toMatchObject([
      {
        url: 'path/to/icon-1.png'
      , reference: 'fluid-icon'
      , type: null
      , size: null
      }
    , {
        url: 'path/to/icon-2.png'
      , reference: 'fluid-icon'
      , type: null
      , size: null
      }
    , {
        url: 'path/to/icon-3.png'
      , reference: 'fluid-icon'
      , type: null
      , size: { width: 128, height: 128 }
      }
    , {
        url: 'path/to/icon-4.png'
      , reference: 'fluid-icon'
      , type: null
      , size: [{ width: 128, height: 128 }, { width: 256, height: 256 }]
      }
    ])
  })
})
