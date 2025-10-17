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

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Сохранение загружено:', JSON.parse(saving));
  } catch (err) {
    console.error('Ошибка при загрузке сохранения:', err);
  }
})();
