export type Repertoire = 'Musica' | 'Cinema' | 'DOR' | 'Lirica' | 'OLAF Opere Letterarie' | 'OLAF Arti Figurative';

export interface RegistrationPayload {
  firstName: string;
  lastName: string;
  taxCode: string;
  email: string;
  password: string;
  phone: string;
  address: string;
  photoBase64?: string;
  repertoires: Repertoire[];
}

export interface UserRecord {
  id: string;
  firstName: string;
  lastName: string;
  taxCode: string;
  email: string;
  passwordHash: string;
  phone: string;
  address: string;
  photoBase64?: string;
  repertoires: Repertoire[];
  createdAt: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
