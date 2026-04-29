import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import type { UserRecord } from '../types/user.js';

const usersFilePath = join(process.cwd(), 'users.json');

export const readUsers = async (): Promise<UserRecord[]> => {
  const raw = await fs.readFile(usersFilePath, 'utf-8');
  return JSON.parse(raw) as UserRecord[];
};

export const writeUsers = async (users: UserRecord[]): Promise<void> => {
  await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
};

export const findUserByEmail = async (email: string): Promise<UserRecord | undefined> => {
  const users = await readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
};

export const findUserByTaxCode = async (taxCode: string): Promise<UserRecord | undefined> => {
  const users = await readUsers();
  return users.find((u) => u.taxCode.toUpperCase() === taxCode.toUpperCase());
};
