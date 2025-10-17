import GameSavingLoader from '../src/app.js';
import read from '../src/reader.js';
import json from '../src/parser.js';

jest.mock('../src/reader.js'); // мок для read
jest.mock('../src/parser.js'); // мок для json

describe('GameSavingLoader', () => {
  const mockBuffer = new ArrayBuffer(10);
  const mockResult = {
    id: 9,
    created: 1546300800,
    userInfo: { id: 1, name: 'Hitman', level: 10, points: 2000 }
  };

  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('load() успешно возвращает объект сохранения', async () => {
    read.mockResolvedValue(mockBuffer);
    json.mockResolvedValue(JSON.stringify(mockResult));

    const result = await GameSavingLoader.load();
    expect(read).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith(mockBuffer);
    expect(JSON.parse(result)).toEqual(mockResult);
  });

  test('load() корректно обрабатывает ошибку при reject read', async () => {
    read.mockRejectedValue(new Error('read failed'));

    try {
      await GameSavingLoader.load();
    } catch (err) {
      expect(err).toBeInstanceOf(Error);
      expect(err.message).toBe('read failed');
    }

    expect(read).toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  test('load() корректно обрабатывает ошибку при reject json', async () => {
    read.mockResolvedValue(mockBuffer);
    json.mockRejectedValue(new Error('json failed'));

    try {
      await GameSavingLoader.load();
    } catch (err) {
      expect(err).toBeInstanceOf(Error);
      expect(err.message).toBe('json failed');
    }

    expect(read).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith(mockBuffer);
  });
});
