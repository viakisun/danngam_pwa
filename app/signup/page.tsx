'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { ChevronLeft, User, Briefcase, Users } from 'lucide-react';

// 폼 스키마 정의
const signupSchema = z.object({
  name: z.string().min(2, '이름은 2자 이상이어야 합니다.'),
  phone: z.string().regex(/^010-?\d{3,4}-?\d{4}$/, '올바른 전화번호 형식이 아닙니다.'),
  email: z.string().email('올바른 이메일 형식이 아닙니다.').optional().or(z.literal('')),
  password: z.string().min(6, '비밀번호는 6자 이상이어야 합니다.'),
  passwordConfirm: z.string(),
  role: z.enum(['FARMER', 'OPERATOR', 'BOTH']),
  // 농가 정보
  farmName: z.string().optional(),
  location: z.string().optional(),
  totalArea: z.number().optional(),
  mainCrops: z.array(z.string()).optional(),
  // 작업자 정보
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  baseLocation: z.string().optional(),
  serviceRadius: z.number().optional(),
}).refine((data) => data.password === data.passwordConfirm, {
  message: '비밀번호가 일치하지 않습니다.',
  path: ['passwordConfirm'],
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: 기본정보, 2: 역할선택, 3: 역할별 추가정보

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: 'FARMER',
      mainCrops: [],
    },
  });

  const watchRole = watch('role');

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.error || '회원가입에 실패했습니다.');
        return;
      }

      // 토큰 저장
      localStorage.setItem('token', result.data.token);
      localStorage.setItem('user', JSON.stringify(result.data.user));

      // 역할에 따라 대시보드로 이동
      if (data.role === 'FARMER') {
        router.push('/farmer/dashboard');
      } else if (data.role === 'OPERATOR') {
        router.push('/operator/dashboard');
      } else {
        router.push('/dashboard'); // BOTH인 경우
      }
    } catch (error) {
      alert('회원가입 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* 헤더 */}
        <div className="flex items-center mb-8">
          <Link href="/" className="mr-4">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold">회원가입</h1>
        </div>

        {/* 진행 표시 */}
        <div className="flex mb-8">
          <div className={`flex-1 h-1 ${step >= 1 ? 'bg-emerald-600' : 'bg-neutral-200'} rounded-l`} />
          <div className={`flex-1 h-1 ${step >= 2 ? 'bg-emerald-600' : 'bg-neutral-200'} mx-1`} />
          <div className={`flex-1 h-1 ${step >= 3 ? 'bg-emerald-600' : 'bg-neutral-200'} rounded-r`} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Step 1: 기본 정보 */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">기본 정보를 입력해주세요</h2>

              <div>
                <label className="block text-sm font-medium mb-1">이름 *</label>
                <input
                  {...register('name')}
                  type="text"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="홍길동"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">휴대폰 번호 *</label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="010-1234-5678"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">이메일 (선택)</label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="hong@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">비밀번호 *</label>
                <input
                  {...register('password')}
                  type="password"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="6자 이상"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">비밀번호 확인 *</label>
                <input
                  {...register('passwordConfirm')}
                  type="password"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="비밀번호 재입력"
                />
                {errors.passwordConfirm && (
                  <p className="text-red-500 text-sm mt-1">{errors.passwordConfirm.message}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
              >
                다음
              </button>
            </div>
          )}

          {/* Step 2: 역할 선택 */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">어떤 역할로 시작하시나요?</h2>

              <div className="space-y-3">
                <label className="block">
                  <input
                    type="radio"
                    {...register('role')}
                    value="FARMER"
                    className="sr-only peer"
                  />
                  <div className="p-4 border-2 rounded-xl cursor-pointer peer-checked:border-emerald-600 peer-checked:bg-emerald-50 hover:border-neutral-300 transition-all">
                    <div className="flex items-start">
                      <User className="w-12 h-12 text-emerald-600 mr-4 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-lg mb-1">🌾 농가</h3>
                        <p className="text-neutral-600 text-sm">
                          농작업을 요청하고 작업자를 찾아요
                        </p>
                      </div>
                    </div>
                  </div>
                </label>

                <label className="block">
                  <input
                    type="radio"
                    {...register('role')}
                    value="OPERATOR"
                    className="sr-only peer"
                  />
                  <div className="p-4 border-2 rounded-xl cursor-pointer peer-checked:border-emerald-600 peer-checked:bg-emerald-50 hover:border-neutral-300 transition-all">
                    <div className="flex items-start">
                      <Briefcase className="w-12 h-12 text-emerald-600 mr-4 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-lg mb-1">🚜 작업자</h3>
                        <p className="text-neutral-600 text-sm">
                          농작업을 대행하고 수익을 올려요
                        </p>
                      </div>
                    </div>
                  </div>
                </label>

                <label className="block">
                  <input
                    type="radio"
                    {...register('role')}
                    value="BOTH"
                    className="sr-only peer"
                  />
                  <div className="p-4 border-2 rounded-xl cursor-pointer peer-checked:border-emerald-600 peer-checked:bg-emerald-50 hover:border-neutral-300 transition-all">
                    <div className="flex items-start">
                      <Users className="w-12 h-12 text-emerald-600 mr-4 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-lg mb-1">🌾🚜 둘 다</h3>
                        <p className="text-neutral-600 text-sm">
                          농가이면서 작업도 대행해요
                        </p>
                      </div>
                    </div>
                  </div>
                </label>
              </div>

              <p className="text-sm text-neutral-500">
                나중에 언제든 변경할 수 있어요
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
                >
                  이전
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
                >
                  다음
                </button>
              </div>
            </div>
          )}

          {/* Step 3: 역할별 추가 정보 */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">추가 정보 (선택)</h2>

              {/* 농가 추가 정보 */}
              {(watchRole === 'FARMER' || watchRole === 'BOTH') && (
                <div className="space-y-4 p-4 bg-emerald-50 rounded-lg">
                  <h3 className="font-medium text-emerald-900">농가 정보</h3>

                  <div>
                    <label className="block text-sm font-medium mb-1">농장 이름</label>
                    <input
                      {...register('farmName')}
                      type="text"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      placeholder="행복한 농장"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">주요 지역</label>
                    <input
                      {...register('location')}
                      type="text"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      placeholder="충남 논산시"
                    />
                  </div>
                </div>
              )}

              {/* 작업자 추가 정보 */}
              {(watchRole === 'OPERATOR' || watchRole === 'BOTH') && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-medium text-blue-900">작업자 정보</h3>

                  <div>
                    <label className="block text-sm font-medium mb-1">사업자명/상호</label>
                    <input
                      {...register('businessName')}
                      type="text"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      placeholder="김농부 농작업 대행"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">활동 지역</label>
                    <input
                      {...register('baseLocation')}
                      type="text"
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      placeholder="충남 논산시"
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
                >
                  이전
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50"
                >
                  {isLoading ? '가입 중...' : '가입 완료'}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* 로그인 링크 */}
        {step === 1 && (
          <div className="mt-6 text-center">
            <p className="text-neutral-600">
              이미 계정이 있으신가요?{' '}
              <Link href="/login" className="text-emerald-600 font-medium hover:underline">
                로그인
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}