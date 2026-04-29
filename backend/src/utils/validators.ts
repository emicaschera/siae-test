import type { LoginPayload, RegistrationPayload } from '../types/user.js';

const taxCodeRegex = /^[A-Z0-9]{16}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateRegistrationPayload = (payload: Partial<RegistrationPayload>): string[] => {
  const errors: string[] = [];
  if (!payload.firstName) errors.push('firstName is required');
  if (!payload.lastName) errors.push('lastName is required');
  if (!payload.taxCode || !taxCodeRegex.test(payload.taxCode.toUpperCase())) errors.push('taxCode is invalid');
  if (!payload.email || !emailRegex.test(payload.email)) errors.push('email is invalid');
  if (!payload.password || payload.password.length < 8) errors.push('password is invalid');
  if (!payload.phone || !/^\d{9,}$/.test(payload.phone)) errors.push('phone is invalid');
  if (!payload.address) errors.push('address is required');
  if (!Array.isArray(payload.repertoires) || payload.repertoires.length === 0) errors.push('repertoires are required');
  return errors;
};

export const validateLoginPayload = (payload: Partial<LoginPayload>): string[] => {
  const errors: string[] = [];
  if (!payload.email || !emailRegex.test(payload.email)) errors.push('email is invalid');
  if (!payload.password) errors.push('password is required');
  return errors;
};
