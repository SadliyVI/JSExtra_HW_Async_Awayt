import GameSavingLoader from '../src/app.js';
import read from '../src/reader.js';
import json from '../src/parser.js';

jest.mock('../src/reader.js');
jest.mock('../src/parser.js');

describe('GameSavingLoader', () => {
    const mockBuffer = new ArrayBuffer(10);
    const mockResult = {
        id: 9,
        created: 1546300800,
        userInfo: { id: 1, name: 'Hitman', level: 10, points: 2000 }
    };

    beforeEach(() => {
        read.mockResolvedValue(mockBuffer);
        json.mockResolvedValue(JSON.stringify(mockResult));
    });

    test('load() возвращает объект сохранения', async () => {
        const result = await GameSavingLoader.load();
        expect(JSON.parse(result)).toEqual(mockResult);
    });

    test('load() вызывает read и json', async () => {
        await GameSavingLoader.load();
        expect(read).toHaveBeenCalled();
        expect(json).toHaveBeenCalledWith(mockBuffer);
    });

    test('load() корректно обрабатывает ошибки', async () => {
        read.mockRejectedValueOnce(new Error('fail'));
        await expect(GameSavingLoader.load()).rejects.toThrow('fail');
    });
});
