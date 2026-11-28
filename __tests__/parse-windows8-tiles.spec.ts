import { test, expect, afterAll } from 'vitest'
import { parseWindows8Tiles } from '@src/parse-windows8-tiles.js'
import { TextParser } from '@utils/text-parser.js'

const textParser = new TextParser()
afterAll(() => textParser.dispose())

test('parseWindows8Tiles', () => {
  const html = `
    <meta name="msapplication-TileImage" content>
    <meta name="msapplication-TileImage" content="path/to/icon.png">
  `

  const result = parseWindows8Tiles(textParser, html)

  expect(result).toMatchObject([
    {
      url: 'path/to/icon.png'
    , reference: 'msapplication-TileImage'
    , type: null
    , size: null
    }
  ])
})
