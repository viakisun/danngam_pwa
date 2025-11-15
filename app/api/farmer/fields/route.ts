import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

// GET: 농가의 포장 목록 조회
export async function GET(request: NextRequest) {
  try {
    // 토큰에서 사용자 정보 추출
    const token = request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: '유효하지 않은 토큰입니다.' },
        { status: 401 }
      );
    }

    // 농가 프로필 확인
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: payload.userId },
    } as any);

    if (!farmerProfile) {
      return NextResponse.json(
        { error: '농가 프로필이 없습니다.' },
        { status: 403 }
      );
    }

    // 포장 목록 조회
    const fields = await prisma.field.findMany({
      where: { farmerProfileId: farmerProfile.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      data: fields,
    });
  } catch (error) {
    console.error('Failed to fetch fields:', error);
    return NextResponse.json(
      { error: '포장 목록을 불러오는데 실패했습니다.' },
      { status: 500 }
    );
  }
}

// POST: 새 포장 등록
export async function POST(request: NextRequest) {
  try {
    // 토큰에서 사용자 정보 추출
    const token = request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: '유효하지 않은 토큰입니다.' },
        { status: 401 }
      );
    }

    // 농가 프로필 확인
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: payload.userId },
    } as any);

    if (!farmerProfile) {
      return NextResponse.json(
        { error: '농가 프로필이 없습니다.' },
        { status: 403 }
      );
    }

    // 요청 데이터 파싱
    const body = await request.json();
    const {
      name,
      location,
      area,
      areaUnit,
      cropType,
      soilType,
      notes,
    } = body;

    // 필수 필드 검증
    if (!name || !location || !area || !cropType) {
      return NextResponse.json(
        { error: '필수 정보를 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    // 포장 생성
    const field = await prisma.field.create({
      data: {
        name,
        location,
        area: parseFloat(area),
        areaUnit: areaUnit || '평',
        cropType,
        soilType,
        notes,
        farmerProfileId: farmerProfile.id,
      },
    });

    return NextResponse.json({
      success: true,
      message: '포장이 성공적으로 등록되었습니다.',
      data: field,
    });
  } catch (error) {
    console.error('Failed to create field:', error);
    return NextResponse.json(
      { error: '포장 등록에 실패했습니다.' },
      { status: 500 }
    );
  }
}