import { TextParser } from '@utils/text-parser.js'
import { extractIconsFromLinkElements } from '@utils/link-element-utils.js'
import { IIcon } from '@src/types.js'

export function parseMaskIcons(textParser: TextParser, html: string): IIcon[] {
  const document = textParser.parseHTML(html)
  return extractIconsFromLinkElements(
    document
  , 'link[rel="mask-icon"]'
  , 'mask-icon'
  )
}
