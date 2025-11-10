import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'clave-super-secreta';
const JWT_EXPIRES_IN = '7d';

export function signJwt(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyJwt<T>(token: string) {
  return jwt.verify(token, JWT_SECRET) as T;
}



