import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, generateToken, formatPhoneNumber } from '@/lib/auth';
import { UserRole } from '@prisma/client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      email,
      phone,
      password,
      name,
      role = 'FARMER',
      // 농가 프로필 정보
      farmName,
      location,
      totalArea,
      mainCrops,
      // 작업자 프로필 정보
      businessName,
      businessType,
      baseLocation,
      serviceRadius,
      serviceAreas,
    } = body;

    // 필수 필드 검증
    if (!phone || !password || !name) {
      return NextResponse.json(
        { error: '필수 정보를 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    // 전화번호 포맷팅
    const formattedPhone = formatPhoneNumber(phone);

    // 비밀번호 길이 체크
    if (password.length < 6) {
      return NextResponse.json(
        { error: '비밀번호는 최소 6자 이상이어야 합니다.' },
        { status: 400 }
      );
    }

    // 기존 사용자 체크
    const existingUser = await prisma.user.findUnique({
      where: { phone: formattedPhone },
    } as any);

    if (existingUser) {
      return NextResponse.json(
        { error: '이미 등록된 전화번호입니다.' },
        { status: 400 }
      );
    }

    // 이메일 중복 체크 (이메일이 제공된 경우)
    if (email) {
      const existingEmail = await prisma.user.findUnique({
        where: { email },
      } as any);
      if (existingEmail) {
        return NextResponse.json(
          { error: '이미 등록된 이메일입니다.' },
          { status: 400 }
        );
      }
    }

    // 비밀번호 해싱
    const hashedPassword = await hashPassword(password);

    // 트랜잭션으로 사용자와 프로필 생성
    const user = await prisma.$transaction(async (tx) => {
      // 사용자 생성
      const newUser = await tx.user.create({
        data: {
          email: email || null,
          phone: formattedPhone,
          password: hashedPassword,
          name,
          role: role as UserRole,
        },
      });

      // 역할에 따른 프로필 생성
      if (role === 'FARMER' || role === 'BOTH') {
        await tx.farmerProfile.create({
          data: {
            userId: newUser.id,
            farmName: farmName || name + '농장',
            location: location || '',
            totalArea: totalArea || 0,
            mainCrops: mainCrops || [],
          },
        });
      }

      if (role === 'OPERATOR' || role === 'BOTH') {
        await tx.operatorProfile.create({
          data: {
            userId: newUser.id,
            businessName: businessName || name + '농작업',
            businessType: businessType || 'Individual',
            baseLocation: baseLocation || location || '',
            serviceRadius: serviceRadius || 30,
            serviceAreas: serviceAreas || [],
          },
        });
      }

      return newUser;
    });

    // JWT 토큰 생성
    const token = generateToken({
      userId: user.id,
      email: user.email || undefined,
      phone: user.phone,
      name: user.name,
      role: user.role,
    });

    // 프로필 정보 가져오기
    const userWithProfiles = await prisma.user.findUnique({
      where: { id: user.id },
      include: {
        farmerProfile: true,
        operatorProfile: true,
      },
    } as any);

    return NextResponse.json({
      success: true,
      message: '회원가입이 완료되었습니다.',
      data: {
        user: {
          id: user.id,
          email: user.email,
          phone: user.phone,
          name: user.name,
          role: user.role,
          farmerProfile: userWithProfiles?.farmerProfile,
          operatorProfile: userWithProfiles?.operatorProfile,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: '회원가입 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}