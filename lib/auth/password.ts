import bcrypt from 'bcryptjs';

export const MIN_PASSWORD_LENGTH = 8;

export function isBcryptHash(hash: string): boolean {
  return typeof hash === 'string' && /^\$2[aby]\$/.test(hash);
}

export function isScryptHash(hash: string): boolean {
  return typeof hash === 'string' && (hash.startsWith('scrypt:') || /^[0-9a-f]{64,}$/i.test(hash));
}

export function passwordHashType(hash: string): 'bcrypt' | 'scrypt' | 'unknown' {
  if (isBcryptHash(hash)) return 'bcrypt';
  if (isScryptHash(hash)) return 'scrypt';
  return 'unknown';
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

async function verifyWithScrypt(plain: string, stored: string): Promise<boolean> {
  try {
    const { scrypt } = await import('crypto');
    const { promisify } = await import('util');
    const scryptAsync = promisify(scrypt);
    if (stored.startsWith('scrypt:')) {
      const [, salt, hex] = stored.split(':');
      if (!salt || !hex) return false;
      const derived = (await scryptAsync(plain, salt, 64)) as Buffer;
      return derived.toString('hex') === hex;
    }
    const derived = (await scryptAsync(plain, 'legacy', 64)) as Buffer;
    return derived.toString('hex') === stored;
  } catch {
    return false;
  }
}

export async function verifyPassword(plain: string, stored: string): Promise<boolean> {
  const type = passwordHashType(stored);
  if (type === 'bcrypt') return bcrypt.compare(plain, stored);
  if (type === 'scrypt') return verifyWithScrypt(plain, stored);
  return false;
}
