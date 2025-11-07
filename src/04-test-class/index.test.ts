import { random } from 'lodash';

// Uncomment the code below and write your tests
import {
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from '.';

jest.mock('lodash', () => ({
  random: jest.fn(),
}));

describe('BankAccount', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(() => {
    jest.unmock('lodash');
  });

  test('should create account with initial balance', () => {
    expect(getBankAccount(100).getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => getBankAccount(100).withdraw(200)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring more than balance', () => {
    const fromAccount = getBankAccount(100);
    const toAccount = getBankAccount(100);
    expect(() => fromAccount.transfer(101, toAccount)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);
    expect(() => account.transfer(50, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    expect(getBankAccount(100).deposit(50).getBalance()).toBe(150);
  });

  test('should withdraw money', () => {
    expect(getBankAccount(100).withdraw(50).getBalance()).toBe(50);
  });

  test('should transfer money', () => {
    const fromAccount = getBankAccount(100);
    const toAccount = getBankAccount(100);

    fromAccount.transfer(50, toAccount);

    expect(fromAccount.getBalance()).toBe(50);
    expect(toAccount.getBalance()).toBe(150);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    (random as jest.Mock).mockReturnValueOnce(10).mockReturnValueOnce(1);
    await expect(getBankAccount(100).fetchBalance()).resolves.toBe(10);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    (random as jest.Mock).mockReturnValueOnce(10).mockReturnValueOnce(1);

    const account = getBankAccount(100);
    await account.synchronizeBalance();

    expect(account.getBalance()).toBe(10);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    (random as jest.Mock).mockReturnValueOnce(10).mockReturnValueOnce(0);

    await expect(getBankAccount(100).synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
