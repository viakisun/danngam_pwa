'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Wheat,
  Truck,
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Shield,
  Clock
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // 로그인 상태 확인
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleGetStarted = () => {
    if (user) {
      // 로그인된 경우 역할에 따라 대시보드로 이동
      if (user.role === 'FARMER') {
        router.push('/farmer/dashboard');
      } else if (user.role === 'OPERATOR') {
        router.push('/operator/dashboard');
      } else if (user.role === 'BOTH') {
        router.push('/dashboard');
      }
    } else {
      router.push('/signup');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Wheat className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-neutral-900">농작업 매칭</h1>
            </div>

            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <span className="text-sm text-neutral-600">
                    안녕하세요, {user.name}님
                  </span>
                  <button
                    onClick={handleGetStarted}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
                  >
                    대시보드로
                  </button>
                  <button
                    onClick={() => {
                      localStorage.clear();
                      sessionStorage.clear();
                      setUser(null);
                    }}
                    className="px-4 py-2 text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    로그아웃
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 text-neutral-700 font-medium hover:text-neutral-900 transition-colors"
                  >
                    로그인
                  </Link>
                  <Link
                    href="/signup"
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
                  >
                    시작하기
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-neutral-900 mb-4">
            농작업 대행 서비스의 새로운 기준
          </h2>
          <p className="text-xl text-neutral-600 mb-8">
            전문 작업자와 농가를 연결하는 스마트 매칭 플랫폼
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={handleGetStarted}
              className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2"
            >
              {user ? '대시보드 바로가기' : '무료로 시작하기'}
              <ArrowRight className="w-5 h-5" />
            </button>
            {!user && (
              <Link
                href="/login"
                className="px-8 py-3 border border-emerald-600 text-emerald-600 rounded-lg font-medium hover:bg-emerald-50 transition-colors"
              >
                로그인
              </Link>
            )}
          </div>
        </div>

        {/* Quick Access for Logged In Users */}
        {user && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">빠른 메뉴</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(user.role === 'FARMER' || user.role === 'BOTH') && (
                <Link
                  href="/farmer/dashboard"
                  className="p-4 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <Wheat className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900">농가 대시보드</p>
                      <p className="text-sm text-neutral-600">포장 관리 및 작업 요청</p>
                    </div>
                  </div>
                </Link>
              )}

              {(user.role === 'OPERATOR' || user.role === 'BOTH') && (
                <Link
                  href="/operator/dashboard"
                  className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Truck className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900">작업자 대시보드</p>
                      <p className="text-sm text-neutral-600">장비 관리 및 작업 찾기</p>
                    </div>
                  </div>
                </Link>
              )}

              {user.role === 'BOTH' && (
                <Link
                  href="/dashboard"
                  className="p-4 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900">통합 대시보드</p>
                      <p className="text-sm text-neutral-600">역할 전환 가능</p>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* For Farmers */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Wheat className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900">농가를 위한</h3>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">검증된 작업자 매칭</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">포장별 작업 관리</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">실시간 작업 진행 확인</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">투명한 가격 비교</span>
              </li>
            </ul>

            {!user && (
              <Link
                href="/signup"
                className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
              >
                농가로 시작하기
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* For Operators */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Truck className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900">작업자를 위한</h3>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">지역별 작업 매칭</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">장비별 최적 작업 추천</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">수익 및 일정 관리</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-700">평점 기반 신뢰 구축</span>
              </li>
            </ul>

            {!user && (
              <Link
                href="/signup"
                className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                작업자로 시작하기
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">1,000+</p>
              <p className="text-sm text-neutral-600">활성 사용자</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">5,000+</p>
              <p className="text-sm text-neutral-600">완료된 작업</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Star className="w-8 h-8 text-yellow-500" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">4.8/5</p>
              <p className="text-sm text-neutral-600">평균 만족도</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">100%</p>
              <p className="text-sm text-neutral-600">안전 거래</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-neutral-900 mb-8">간단한 3단계</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-600">1</span>
              </div>
              <h4 className="text-lg font-semibold text-neutral-900 mb-2">회원가입</h4>
              <p className="text-neutral-600">
                농가 또는 작업자로 간단하게 가입하세요
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-600">2</span>
              </div>
              <h4 className="text-lg font-semibold text-neutral-900 mb-2">매칭</h4>
              <p className="text-neutral-600">
                작업 요청 또는 작업 찾기로 최적의 매칭
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-600">3</span>
              </div>
              <h4 className="text-lg font-semibold text-neutral-900 mb-2">작업 완료</h4>
              <p className="text-neutral-600">
                안전한 작업 진행과 간편한 정산
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {!user && (
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-12 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">
              지금 바로 시작하세요!
            </h3>
            <p className="text-lg mb-8 opacity-95">
              농작업 매칭의 새로운 경험을 무료로 체험해보세요
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/signup"
                className="px-8 py-3 bg-white text-emerald-600 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
              >
                무료 회원가입
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                로그인
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-neutral-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Wheat className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-neutral-700">농작업 매칭 플랫폼</span>
            </div>

            <div className="text-sm text-neutral-600">
              © 2024 FarmWork AU. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}