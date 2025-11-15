import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, generateToken, formatPhoneNumber } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, password } = body;

    // 필수 필드 검증
    if (!phone || !password) {
      return NextResponse.json(
        { error: '전화번호와 비밀번호를 입력해주세요.' },
        { status: 400 }
      );
    }

    // 전화번호 포맷팅
    const formattedPhone = formatPhoneNumber(phone);

    // 사용자 찾기
    const user = await prisma.user.findUnique({
      where: { phone: formattedPhone },
      include: {
        farmerProfile: true,
        operatorProfile: true,
      },
    } as any);

    if (!user) {
      return NextResponse.json(
        { error: '전화번호 또는 비밀번호가 일치하지 않습니다.' },
        { status: 401 }
      );
    }

    // 비밀번호 검증
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: '전화번호 또는 비밀번호가 일치하지 않습니다.' },
        { status: 401 }
      );
    }

    // JWT 토큰 생성
    const token = generateToken({
      userId: user.id,
      email: user.email || undefined,
      phone: user.phone,
      name: user.name,
      role: user.role,
    });

    // 응답 데이터에서 비밀번호 제외
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({
      success: true,
      message: '로그인 성공',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: '로그인 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}