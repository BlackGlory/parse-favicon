import { queryAll, css } from '@blackglory/query'
import { filter, map, toArray } from 'iterable-operator'
import { pipe } from 'extra-utils'
import { TextParser } from '@utils/text-parser.js'
import { extractAttributes } from '@utils/extract-attributes.js'
import { isAbsoluteOrRelativeURLString } from '@utils/is-absolute-or-relative-url-string.js'
import { IIcon } from '@src/types.js'

export function parseWindows8Tiles(textParser: TextParser, html: string): IIcon[] {
  const document = textParser.parseHTML(html)
  return extractWindows8TileIcons(document)
}

function extractWindows8TileIcons(document: Document): IIcon[] {
  const elements = queryAll.call(
    document
  , css`meta[name="msapplication-TileImage"]`
  ) as Element[]

  return pipe(
    elements
  , elements => extractAttributes(elements, 'content')
  , contents => filter(contents, isAbsoluteOrRelativeURLString)
  , urls => map(urls, createWindows8TileIcon)
  , toArray
  )

  function createWindows8TileIcon(url: string): IIcon {
    return {
      url
    , reference: 'msapplication-TileImage'
    , type: null
    , size: null
    }
  }
}
