// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

describe('throttledGetDataFromApi', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';

  test('should create instance with provided base url', async () => {
    (axios.create as jest.Mock).mockReturnValueOnce({
      get: jest.fn().mockResolvedValue({ data: 1 }),
    });
    await throttledGetDataFromApi('/users');
    expect(axios.create).toHaveBeenCalledWith({ baseURL });
  });

  test('should perform request to correct provided url', async () => {
    const get = jest.fn().mockResolvedValue({ data: 1 });
    const create = jest.fn().mockReturnValue({ get });

    (axios.create as jest.Mock).mockImplementation(create);

    await throttledGetDataFromApi('/users');
    expect(get).toHaveBeenCalledWith('/users');
  });

  test('should return response data', async () => {
    (axios.create as jest.Mock).mockReturnValueOnce({
      get: jest.fn().mockResolvedValue({ data: 1 }),
    });
    await expect(throttledGetDataFromApi('/users')).resolves.toBe(1);
  });
});
