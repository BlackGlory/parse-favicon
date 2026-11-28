import { AbstractTextParser } from './abstract-text-parser.js'
import { JSDOM } from 'jsdom'

export class TextParser extends AbstractTextParser {
  private dom = new JSDOM()
  protected parser = new this.dom.window.DOMParser()

  dispose(): void {
    this.dom.window.close()
  }
}
