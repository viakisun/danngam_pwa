import { jwtVerify, SignJWT } from 'jose';
import type { UserRole } from '@prisma/client';

// JWT Secret - Edge Runtime compatible
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production-2024'
);

export interface JWTPayload {
  userId: string;
  email?: string;
  phone: string;
  name: string;
  role: UserRole;
}

// Edge Runtime 호환 JWT 토큰 검증
export async function verifyTokenEdge(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch (error) {
    return null;
  }
}

// Edge Runtime 호환 JWT 토큰 생성 (필요시 사용)
export async function generateTokenEdge(payload: JWTPayload): Promise<string> {
  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);

  return token;
}