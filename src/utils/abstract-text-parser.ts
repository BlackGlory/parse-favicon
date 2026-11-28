export abstract class AbstractTextParser {
  protected abstract parser: DOMParser

  parseHTML(html: string): Document {
    return this.parser.parseFromString(html, 'text/html')
  }

  parseXML(xml: string): Document {
    return this.parser.parseFromString(xml, 'text/xml')
  }

  abstract dispose(): void
}
