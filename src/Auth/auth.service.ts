import { generateRandomToken,
    findUserByEmail,
    createUser,
    createRefreshToken,
    findRefreshToken,
    deleteRefreshToken } from './auth.repository';
import bcrypt from 'bcrypt';

export const registerUser = async (email: string, password: string) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new Error('User already exists');
  }
  const passwordHash = await bcrypt.hash(password, 10);
  return await createUser(email, passwordHash);
}

export const loginUser = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new Error('Invalid email or password');
  }
  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    throw new Error('Invalid email or password');
  }
  return user;
};

export const generateRefreshToken = async (userId: string, expiresAt: Date) => {
    return await createRefreshToken(userId, expiresAt);
};

export const getRefreshToken = async (token: string) => {
    return await findRefreshToken(token);
};

export const removeRefreshToken = async (token: string) => {
    return await deleteRefreshToken(token);
};          
export const generateToken = (length: number): string => {
    return generateRandomToken(length);
};