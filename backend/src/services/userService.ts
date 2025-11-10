import { prisma } from '../config/db';
import bcrypt from 'bcryptjs';

export async function createUser(email: string, password: string, role: 'user' | 'admin' = 'user') {
  const hash = await bcrypt.hash(password, 10);
  return prisma.user.create({ data: { email, password: hash, role } });
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function validatePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}



