import { TextParser } from '@utils/text-parser.js'
import { extractIconsFromLinkElements } from '@utils/link-element-utils.js'
import { IIcon } from '@src/types.js'

export function parseAppleTouchIcons(textParser: TextParser, html: string): IIcon[] {
  const document = textParser.parseHTML(html)

  return [
    ...extractIconsFromLinkElements(
      document
    , 'link[rel="apple-touch-icon"]'
    , 'apple-touch-icon'
    )
  , ...extractIconsFromLinkElements(
      document
    , 'link[rel="apple-touch-icon-precomposed"]'
    , 'apple-touch-icon-precomposed'
    )
  ]
}
