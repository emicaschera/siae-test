import type { RegistrationState } from '../types/registration';
export const isLetters = (v: string): boolean => /^[A-Za-zÀ-ÿ'\s-]+$/.test(v);
export const isTaxCode = (v: string): boolean => /^[A-Z0-9]{16}$/.test(v.toUpperCase());
export const isStrongPassword = (v: string): boolean => /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(v);
export const validateStep = (step: number, d: RegistrationState): string[] => {
  const e: string[] = [];
  if (step === 1) { if (!isLetters(d.firstName)) e.push('Nome non valido'); if (!isLetters(d.lastName)) e.push('Cognome non valido'); if (!isTaxCode(d.taxCode)) e.push('Codice fiscale non valido'); }
  if (step === 2) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.push('Email non valida'); if (!isStrongPassword(d.password)) e.push('Password non valida'); if (d.password !== d.confirmPassword) e.push('Le password non coincidono'); }
  if (step === 3) { if (!/^\d{9,}$/.test(d.phone)) e.push('Telefono non valido'); if (!d.address) e.push('Indirizzo obbligatorio'); }
  if (step === 5 && d.repertoires.length === 0) e.push('Seleziona almeno un repertorio');
  return e;
};
