import type { RegistrationState } from '../types/registration';
const BASE = 'http://localhost:3001/api';
export const registerUser = async (data: RegistrationState): Promise<Response> => fetch(`${BASE}/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data }) });
export const loginUser = async (email: string, password: string): Promise<Response> => fetch(`${BASE}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
