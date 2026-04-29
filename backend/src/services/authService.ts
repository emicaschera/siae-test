import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { UserRecord } from '../types/user.js';

export const hashPassword = async (password: string): Promise<string> => bcrypt.hash(password, 10);
export const comparePassword = async (password: string, hash: string): Promise<boolean> => bcrypt.compare(password, hash);

export const signToken = (user: UserRecord): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is required');
  return jwt.sign({ sub: user.id, email: user.email }, secret, { expiresIn: '1h' });
};
