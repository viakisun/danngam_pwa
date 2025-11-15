'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';

// 폼 스키마 정의
const loginSchema = z.object({
  phone: z.string().regex(/^010-?\d{3,4}-?\d{4}$/, '올바른 전화번호 형식이 아닙니다.'),
  password: z.string().min(1, '비밀번호를 입력해주세요.'),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: data.phone,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.error || '로그인에 실패했습니다.');
        return;
      }

      // 토큰 저장
      if (data.rememberMe) {
        localStorage.setItem('token', result.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.user));
      } else {
        sessionStorage.setItem('token', result.data.token);
        sessionStorage.setItem('user', JSON.stringify(result.data.user));
      }

      // 역할에 따라 대시보드로 이동
      const userRole = result.data.user.role;
      if (userRole === 'FARMER') {
        router.push('/farmer/dashboard');
      } else if (userRole === 'OPERATOR') {
        router.push('/operator/dashboard');
      } else if (userRole === 'BOTH') {
        router.push('/dashboard');
      } else {
        router.push('/');
      }
    } catch (error) {
      alert('로그인 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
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
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                placeholder="010-1234-5678"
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
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent pr-12"
                  placeholder="비밀번호 입력"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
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
                />
                <span className="ml-2 text-sm text-neutral-700">자동 로그인</span>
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
              className="w-full py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  로그인 중...
                </span>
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

          {/* 소셜 로그인 버튼 */}
          <div className="mt-6 space-y-3">
            <button
              type="button"
              className="w-full py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2"
            >
              <div className="w-5 h-5 bg-yellow-400 rounded"></div>
              <span>카카오로 시작하기</span>
            </button>
            <button
              type="button"
              className="w-full py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2"
            >
              <div className="w-5 h-5 bg-green-500 rounded"></div>
              <span>네이버로 시작하기</span>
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
        </div>
      </div>
    </div>
  );
}