import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';
import { comparePassword, hashPassword, signToken } from '../services/authService.js';
import { findUserByEmail, findUserByTaxCode, readUsers, writeUsers } from '../services/userService.js';
import { validateLoginPayload, validateRegistrationPayload } from '../utils/validators.js';
import type { LoginPayload, RegistrationPayload, UserRecord } from '../types/user.js';

/**
 * POST /api/register
 * Input: registration payload with personal/contact/credentials/repertoires
 * Output: 201 with user summary, 409 if user exists, 400 if invalid input
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  const payload = req.body as Partial<RegistrationPayload>;
  const errors = validateRegistrationPayload(payload);
  if (errors.length > 0) {
    res.status(400).json({ errors });
    return;
  }

  const existingEmail = await findUserByEmail(payload.email!);
  const existingTaxCode = await findUserByTaxCode(payload.taxCode!);
  if (existingEmail || existingTaxCode) {
    res.status(409).json({ message: 'User already exists. Please login.' });
    return;
  }

  const users = await readUsers();
  const passwordHash = await hashPassword(payload.password!);
  const user: UserRecord = {
    id: randomUUID(),
    firstName: payload.firstName!,
    lastName: payload.lastName!,
    taxCode: payload.taxCode!.toUpperCase(),
    email: payload.email!,
    passwordHash,
    phone: payload.phone!,
    address: payload.address!,
    photoBase64: payload.photoBase64,
    repertoires: payload.repertoires!,
    createdAt: new Date().toISOString()
  };

  users.push(user);
  await writeUsers(users);
  res.status(201).json({ id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email });
};

/**
 * POST /api/login
 * Input: email and password
 * Output: 200 with JWT token, 401 for invalid credentials, 400 if invalid input
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  const payload = req.body as Partial<LoginPayload>;
  const errors = validateLoginPayload(payload);
  if (errors.length > 0) {
    res.status(400).json({ errors });
    return;
  }

  const user = await findUserByEmail(payload.email!);
  if (!user) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }
  const ok = await comparePassword(payload.password!, user.passwordHash);
  if (!ok) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }
  const token = signToken(user);
  res.status(200).json({ token });
};
