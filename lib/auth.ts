import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRole } from '@prisma/client';

// JWT Secret - Must be set in environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production-2024';

// 개발 환경에서만 경고 표시
if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'development') {
  console.warn('⚠️  JWT_SECRET 환경 변수가 설정되지 않았습니다. 기본값을 사용합니다.');
}

export interface JWTPayload {
  userId: string;
  email?: string;
  phone: string;
  name: string;
  role: UserRole;
}

// 비밀번호 해싱
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

// 비밀번호 검증
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// JWT 토큰 생성
export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d', // 7일 유효
  });
}

// JWT 토큰 검증
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

// 전화번호 포맷팅 (010-1234-5678 -> 01012345678)
export function formatPhoneNumber(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}

// 전화번호 표시 포맷 (01012345678 -> 010-1234-5678)
export function displayPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/[^0-9]/g, '');
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7)}`;
  }
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}