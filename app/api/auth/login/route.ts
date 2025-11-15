import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { verifyPassword, generateToken, formatPhoneNumber } from '@/lib/auth';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

// 오류 타입 정의
export enum LoginErrorType {
  MISSING_CREDENTIALS = 'MISSING_CREDENTIALS',
  INVALID_PHONE_FORMAT = 'INVALID_PHONE_FORMAT',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  INCORRECT_PASSWORD = 'INCORRECT_PASSWORD',
  DATABASE_ERROR = 'DATABASE_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  JWT_ERROR = 'JWT_ERROR',
}

// 오류 메시지 맵핑
const errorMessages: Record<LoginErrorType, string> = {
  [LoginErrorType.MISSING_CREDENTIALS]: '전화번호와 비밀번호를 입력해주세요.',
  [LoginErrorType.INVALID_PHONE_FORMAT]: '올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)',
  [LoginErrorType.USER_NOT_FOUND]: '등록되지 않은 전화번호입니다. 회원가입을 먼저 진행해주세요.',
  [LoginErrorType.INCORRECT_PASSWORD]: '비밀번호가 일치하지 않습니다. 다시 확인해주세요.',
  [LoginErrorType.DATABASE_ERROR]: '데이터베이스 연결에 실패했습니다. 잠시 후 다시 시도해주세요.',
  [LoginErrorType.SERVER_ERROR]: '서버 오류가 발생했습니다. 관리자에게 문의해주세요.',
  [LoginErrorType.JWT_ERROR]: '인증 토큰 생성에 실패했습니다. 환경 설정을 확인해주세요.',
};

export async function POST(request: Request) {
  let errorType: LoginErrorType | null = null;
  let errorDetails: any = null;

  try {
    // 1. 요청 본문 파싱
    const body = await request.json();
    const { phone, password, rememberMe = false } = body;

    // 2. 필수 필드 검증
    if (!phone || !password) {
      errorType = LoginErrorType.MISSING_CREDENTIALS;
      return NextResponse.json(
        {
          success: false,
          error: errorMessages[errorType],
          errorType,
          fields: {
            phone: !phone ? '전화번호를 입력해주세요.' : undefined,
            password: !password ? '비밀번호를 입력해주세요.' : undefined,
          }
        },
        { status: 400 }
      );
    }

    // 3. 전화번호 포맷 검증
    const formattedPhone = formatPhoneNumber(phone);
    if (formattedPhone.length < 10 || formattedPhone.length > 11) {
      errorType = LoginErrorType.INVALID_PHONE_FORMAT;
      return NextResponse.json(
        {
          success: false,
          error: errorMessages[errorType],
          errorType,
          details: '전화번호는 10-11자리 숫자여야 합니다.'
        },
        { status: 400 }
      );
    }

    // 4. 데이터베이스에서 사용자 찾기
    let user;
    try {
      user = await prisma.user.findUnique({
        where: { phone: formattedPhone },
        include: {
          farmerProfile: true,
          operatorProfile: true,
        },
      } as any);
    } catch (dbError) {
      // 데이터베이스 연결 오류
      console.error('Database connection error:', dbError);
      errorType = LoginErrorType.DATABASE_ERROR;
      errorDetails = dbError;

      if (dbError instanceof PrismaClientKnownRequestError) {
        // Prisma 특정 오류 처리
        if (dbError.code === 'P2002') {
          errorDetails = '데이터베이스 제약 조건 오류';
        } else if (dbError.code === 'P2024') {
          errorDetails = '데이터베이스 연결 시간 초과';
        }
      }

      return NextResponse.json(
        {
          success: false,
          error: errorMessages[errorType],
          errorType,
          details: process.env.NODE_ENV === 'development' ? errorDetails : undefined
        },
        { status: 503 }
      );
    }

    // 5. 사용자 존재 여부 확인
    if (!user) {
      errorType = LoginErrorType.USER_NOT_FOUND;
      console.log(`Login attempt failed: User not found for phone ${formattedPhone}`);

      // 보안을 위해 프로덕션에서는 일반적인 메시지 반환
      const message = process.env.NODE_ENV === 'development'
        ? errorMessages[errorType]
        : '전화번호 또는 비밀번호가 일치하지 않습니다.';

      return NextResponse.json(
        {
          success: false,
          error: message,
          errorType: process.env.NODE_ENV === 'development' ? errorType : undefined
        },
        { status: 401 }
      );
    }

    // 6. 비밀번호 검증
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      errorType = LoginErrorType.INCORRECT_PASSWORD;
      console.log(`Login attempt failed: Incorrect password for user ${user.id}`);

      // 보안을 위해 프로덕션에서는 일반적인 메시지 반환
      const message = process.env.NODE_ENV === 'development'
        ? errorMessages[errorType]
        : '전화번호 또는 비밀번호가 일치하지 않습니다.';

      return NextResponse.json(
        {
          success: false,
          error: message,
          errorType: process.env.NODE_ENV === 'development' ? errorType : undefined
        },
        { status: 401 }
      );
    }

    // 7. JWT 토큰 생성
    let token;
    try {
      token = generateToken({
        userId: user.id,
        email: user.email || undefined,
        phone: user.phone,
        name: user.name,
        role: user.role,
      });
    } catch (jwtError) {
      console.error('JWT generation error:', jwtError);
      errorType = LoginErrorType.JWT_ERROR;

      return NextResponse.json(
        {
          success: false,
          error: errorMessages[errorType],
          errorType,
          details: process.env.NODE_ENV === 'development' ? 'JWT_SECRET이 설정되지 않았거나 잘못되었습니다.' : undefined
        },
        { status: 500 }
      );
    }

    // 8. 응답 데이터에서 비밀번호 제외
    const { password: _, ...userWithoutPassword } = user;

    // 9. 쿠키 설정
    const cookieStore = cookies();

    // 토큰 쿠키 설정
    cookieStore.set('token', token, {
      httpOnly: true,  // JavaScript에서 접근 불가 (XSS 방지)
      secure: process.env.NODE_ENV === 'production',  // HTTPS에서만 전송
      sameSite: 'lax',  // CSRF 공격 방지
      maxAge: rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7,  // 30일 또는 7일
      path: '/',
    });

    // 사용자 정보 쿠키 설정 (비민감 정보)
    cookieStore.set('userRole', user.role, {
      httpOnly: false,  // 클라이언트에서 읽기 가능
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7,
      path: '/',
    });

    console.log(`Login successful for user ${user.id} (${user.name})`);

    // 10. 성공 응답 반환
    return NextResponse.json({
      success: true,
      message: '로그인에 성공했습니다.',
      data: {
        user: userWithoutPassword,
        token, // 클라이언트 호환성을 위해 토큰도 반환
        redirectUrl: user.role === 'FARMER' ? '/farmer/dashboard' :
                     user.role === 'OPERATOR' ? '/operator/dashboard' :
                     '/dashboard'
      },
    });

  } catch (error) {
    // 예상치 못한 오류 처리
    console.error('Unexpected login error:', error);
    errorType = LoginErrorType.SERVER_ERROR;

    // 오류 스택 추적 (개발 환경에서만)
    if (process.env.NODE_ENV === 'development') {
      console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    }

    return NextResponse.json(
      {
        success: false,
        error: errorMessages[errorType],
        errorType,
        details: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : undefined
      },
      { status: 500 }
    );
  }
}