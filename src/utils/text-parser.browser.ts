import { AbstractTextParser } from './abstract-text-parser.js'

export class TextParser extends AbstractTextParser {
  protected parser = new DOMParser()

  dispose(): void {}
}
