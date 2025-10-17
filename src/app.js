import read from './reader.js';
import json from './parser.js';

export default class GameSavingLoader {
  static async load() {
    // eslint-disable-next-line no-useless-catch
    try {
      const buffer = await read();
      const data = await json(buffer);
      return data;
    } catch (err) {
      throw err;
    }
  }
}
