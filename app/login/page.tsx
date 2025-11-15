'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { ChevronLeft, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { ToastContainer, useToast } from '@/components/ui/toast';

// 폼 스키마 정의
const loginSchema = z.object({
  phone: z.string().regex(/^010-?\d{3,4}-?\d{4}$/, '올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)'),
  password: z.string().min(1, '비밀번호를 입력해주세요.'),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

// 오류 타입 (API와 동일)
enum LoginErrorType {
  MISSING_CREDENTIALS = 'MISSING_CREDENTIALS',
  INVALID_PHONE_FORMAT = 'INVALID_PHONE_FORMAT',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  INCORRECT_PASSWORD = 'INCORRECT_PASSWORD',
  DATABASE_ERROR = 'DATABASE_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  JWT_ERROR = 'JWT_ERROR',
}

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: data.phone,
          password: data.password,
          rememberMe: data.rememberMe,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        // 오류 타입별 처리
        const errorType = result.errorType as LoginErrorType;
        const errorMessage = result.error || '로그인에 실패했습니다.';

        // 특정 필드 오류 처리
        if (result.fields) {
          if (result.fields.phone) {
            setError('phone', { message: result.fields.phone });
          }
          if (result.fields.password) {
            setError('password', { message: result.fields.password });
          }
        }

        // 오류 메시지 표시
        switch (errorType) {
          case LoginErrorType.USER_NOT_FOUND:
            setErrorMessage('등록되지 않은 전화번호입니다. 회원가입을 먼저 진행해주세요.');
            addToast({
              type: 'warning',
              title: '사용자를 찾을 수 없습니다',
              message: '회원가입이 필요합니다.',
            });
            break;

          case LoginErrorType.INCORRECT_PASSWORD:
            setErrorMessage('비밀번호가 일치하지 않습니다.');
            addToast({
              type: 'error',
              title: '로그인 실패',
              message: '비밀번호를 다시 확인해주세요.',
            });
            break;

          case LoginErrorType.DATABASE_ERROR:
            setErrorMessage('서버에 연결할 수 없습니다. 잠시 후 다시 시도해주세요.');
            addToast({
              type: 'error',
              title: '서버 연결 오류',
              message: '데이터베이스에 연결할 수 없습니다.',
            });
            break;

          case LoginErrorType.JWT_ERROR:
            setErrorMessage('인증 시스템 오류가 발생했습니다.');
            addToast({
              type: 'error',
              title: '인증 오류',
              message: '시스템 관리자에게 문의해주세요.',
            });
            break;

          default:
            setErrorMessage(errorMessage);
            addToast({
              type: 'error',
              title: '로그인 실패',
              message: errorMessage,
            });
        }

        // 개발 환경에서 추가 정보 표시
        if (process.env.NODE_ENV === 'development' && result.details) {
          console.error('Login error details:', result.details);
        }

        return;
      }

      // 로그인 성공
      addToast({
        type: 'success',
        title: '로그인 성공',
        message: `환영합니다, ${result.data.user.name}님!`,
      });

      // 쿠키는 서버에서 이미 설정되었으므로, 클라이언트 스토리지는 백업용으로만 사용
      if (typeof window !== 'undefined') {
        // 사용자 정보와 토큰 저장
        if (data.rememberMe) {
          // 자동 로그인 체크 시 localStorage 사용 (30일 유지)
          localStorage.setItem('user', JSON.stringify(result.data.user));
          localStorage.setItem('token', result.data.token);
        } else {
          // 미체크 시 sessionStorage 사용 (브라우저 종료 시 삭제)
          sessionStorage.setItem('user', JSON.stringify(result.data.user));
          sessionStorage.setItem('token', result.data.token);
        }
      }

      // 리다이렉트 URL 사용 또는 역할 기반 라우팅
      const redirectUrl = result.data.redirectUrl ||
        (result.data.user.role === 'FARMER' ? '/farmer/dashboard' :
         result.data.user.role === 'OPERATOR' ? '/operator/dashboard' :
         '/dashboard');

      // 약간의 지연 후 이동 (토스트 메시지를 볼 수 있도록)
      console.log('Redirecting to:', redirectUrl);
      console.log('Token stored:', result.data.token ? 'Yes' : 'No');
      console.log('User role:', result.data.user.role);

      setTimeout(() => {
        console.log('Executing redirect now...');
        router.push(redirectUrl);
        // Fallback: window.location을 사용하여 강제 리다이렉트
        setTimeout(() => {
          if (window.location.pathname === '/login') {
            console.log('Router.push failed, using window.location');
            window.location.href = redirectUrl;
          }
        }, 500);
      }, 1000);

    } catch (error) {
      // 네트워크 오류 또는 기타 예외
      console.error('Login error:', error);

      let errorMsg = '로그인 중 오류가 발생했습니다.';

      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        errorMsg = '서버에 연결할 수 없습니다. 인터넷 연결을 확인해주세요.';
        addToast({
          type: 'error',
          title: '네트워크 오류',
          message: '서버와 통신할 수 없습니다.',
        });
      } else if (error instanceof Error) {
        errorMsg = error.message;
        addToast({
          type: 'error',
          title: '예상치 못한 오류',
          message: process.env.NODE_ENV === 'development' ? error.message : '잠시 후 다시 시도해주세요.',
        });
      }

      setErrorMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      {/* 토스트 컨테이너 */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="flex-1 flex flex-col justify-center px-4">
        <div className="max-w-md w-full mx-auto">
          {/* 뒤로가기 버튼 */}
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-neutral-600 hover:text-neutral-900">
              <ChevronLeft className="w-5 h-5 mr-1" />
              <span>뒤로가기</span>
            </Link>
          </div>

          {/* 로고 및 제목 */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-emerald-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">농작업</span>
            </div>
            <h1 className="text-2xl font-bold text-neutral-900">다시 만나서 반가워요!</h1>
            <p className="text-neutral-600 mt-2">농작업 매칭 서비스에 로그인하세요</p>
          </div>

          {/* 전역 오류 메시지 */}
          {errorMessage && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-red-800">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* 로그인 폼 */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">
                휴대폰 번호
              </label>
              <input
                {...register('phone')}
                id="phone"
                type="tel"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent ${
                  errors.phone ? 'border-red-500' : 'border-neutral-300'
                }`}
                placeholder="010-1234-5678"
                disabled={isLoading}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-1">
                비밀번호
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent pr-12 ${
                    errors.password ? 'border-red-500' : 'border-neutral-300'
                  }`}
                  placeholder="비밀번호 입력"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="w-4 h-4 text-emerald-600 border-neutral-300 rounded focus:ring-emerald-500"
                  disabled={isLoading}
                />
                <span className="ml-2 text-sm text-neutral-700">30일간 로그인 유지</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                비밀번호 찾기
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  로그인 중...
                </>
              ) : (
                '로그인'
              )}
            </button>
          </form>

          {/* 구분선 */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-neutral-50 text-neutral-500">또는</span>
              </div>
            </div>
          </div>

          {/* 소셜 로그인 버튼 (향후 구현) */}
          <div className="mt-6 space-y-3">
            <button
              type="button"
              disabled
              className="w-full py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="w-5 h-5 bg-yellow-400 rounded"></div>
              <span>카카오로 시작하기 (준비중)</span>
            </button>
            <button
              type="button"
              disabled
              className="w-full py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="w-5 h-5 bg-green-500 rounded"></div>
              <span>네이버로 시작하기 (준비중)</span>
            </button>
          </div>

          {/* 회원가입 링크 */}
          <div className="mt-8 text-center">
            <p className="text-neutral-600">
              아직 계정이 없으신가요?{' '}
              <Link href="/signup" className="text-emerald-600 font-medium hover:underline">
                회원가입
              </Link>
            </p>
          </div>

          {/* 개발 환경 테스트 정보 */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs font-semibold text-blue-800 mb-2">개발 환경 테스트 정보:</p>
              <div className="text-xs text-blue-700 space-y-1">
                <p>• 전화번호 형식: 010-XXXX-XXXX</p>
                <p>• 데이터베이스 연결 상태 확인 필요</p>
                <p>• JWT_SECRET 환경변수 설정 확인</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}