'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Wrench,
  Briefcase,
  MessageSquare,
  User,
  Search,
  Calendar,
  TrendingUp,
  DollarSign,
  Clock,
  ChevronRight,
  MapPin,
  Star,
  Truck
} from 'lucide-react';

interface UserData {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: string;
  operatorProfile?: {
    businessName: string;
    businessType: string;
    baseLocation: string;
    serviceRadius: number;
    serviceAreas: string[];
  };
}

export default function OperatorDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [stats, setStats] = useState({
    activeJobs: 0,
    completedJobs: 0,
    monthlyEarnings: 0,
    rating: 4.8,
    upcomingWork: 0,
    totalEquipment: 0,
  });

  useEffect(() => {
    // 사용자 정보 가져오기
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');

    if (!userData || !token) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // 통계 데이터 가져오기 (추후 API 연동)
    fetchDashboardStats();
  }, [router]);

  const fetchDashboardStats = async () => {
    // TODO: API 호출로 실제 데이터 가져오기
    setStats({
      activeJobs: 3,
      completedJobs: 42,
      monthlyEarnings: 3500000,
      rating: 4.8,
      upcomingWork: 5,
      totalEquipment: 4,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    router.push('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* 헤더 */}
      <header className="bg-white shadow-sm">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">
                안녕하세요, {user.name}님
              </h1>
              <p className="text-sm text-neutral-600 mt-1">
                {user.operatorProfile?.businessName || '농작업 대행'}
              </p>
            </div>
            <button
              onClick={() => router.push('/operator/profile')}
              className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
            >
              <User className="w-6 h-6 text-neutral-700" />
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* 수익 및 평점 카드 */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-blue-100 text-sm">이번 달 수익</p>
              <p className="text-3xl font-bold mt-1">
                ₩{stats.monthlyEarnings.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-xl font-bold">{stats.rating}</span>
              </div>
              <p className="text-blue-100 text-sm">평균 평점</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.activeJobs}</p>
              <p className="text-blue-100 text-xs">진행중</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.upcomingWork}</p>
              <p className="text-blue-100 text-xs">예정</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.completedJobs}</p>
              <p className="text-blue-100 text-xs">완료</p>
            </div>
          </div>
        </div>

        {/* 빠른 작업 찾기 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h2 className="text-lg font-semibold mb-3 text-neutral-900">빠른 작업 찾기</h2>
          <button
            onClick={() => router.push('/operator/jobs/search')}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            <span>새로운 작업 찾기</span>
          </button>
        </div>

        {/* 통계 카드 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Truck className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-neutral-900">{stats.totalEquipment}</span>
            </div>
            <p className="text-sm text-neutral-600">보유 장비</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold text-neutral-900">
                {user.operatorProfile?.serviceRadius || 30}km
              </span>
            </div>
            <p className="text-sm text-neutral-600">서비스 반경</p>
          </div>
        </div>

        {/* 메뉴 섹션 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">작업 관리</h2>
          </div>

          <div className="divide-y divide-neutral-200">
            <Link
              href="/operator/equipment"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">장비 관리</p>
                  <p className="text-sm text-neutral-600">보유 장비 등록 및 관리</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>

            <Link
              href="/operator/jobs"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">내 작업</p>
                  <p className="text-sm text-neutral-600">진행중인 작업 관리</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>

            <Link
              href="/operator/schedule"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">작업 일정</p>
                  <p className="text-sm text-neutral-600">일정 및 스케줄 관리</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>

            <Link
              href="/operator/earnings"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">수익 관리</p>
                  <p className="text-sm text-neutral-600">수익 내역 및 정산</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>
          </div>
        </div>

        {/* 오늘의 일정 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">오늘의 일정</h2>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-neutral-900">논 제초 작업</p>
                <p className="text-sm text-neutral-600">오전 9:00 - 충남 논산시 연무읍</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-neutral-900">밭 경운 작업</p>
                <p className="text-sm text-neutral-600">오후 2:00 - 충남 논산시 부적면</p>
              </div>
            </div>
          </div>
        </div>

        {/* 새로운 작업 요청 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-neutral-900">새로운 작업 요청</h2>
            <Link href="/operator/jobs/search" className="text-sm text-blue-600 font-medium">
              모두 보기
            </Link>
          </div>

          <div className="p-4 space-y-3">
            <div className="border border-neutral-200 rounded-lg p-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium text-neutral-900">벼 수확 작업</p>
                  <p className="text-sm text-neutral-600">충남 공주시 • 10월 25일</p>
                </div>
                <span className="text-sm font-medium text-emerald-600">₩350,000</span>
              </div>
              <button className="w-full py-2 bg-blue-600 text-white text-sm rounded-lg font-medium hover:bg-blue-700 transition-colors">
                상세 보기
              </button>
            </div>

            <div className="border border-neutral-200 rounded-lg p-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium text-neutral-900">과수원 방제 작업</p>
                  <p className="text-sm text-neutral-600">충남 논산시 • 10월 28일</p>
                </div>
                <span className="text-sm font-medium text-emerald-600">₩250,000</span>
              </div>
              <button className="w-full py-2 bg-blue-600 text-white text-sm rounded-lg font-medium hover:bg-blue-700 transition-colors">
                상세 보기
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 하단 네비게이션 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200">
        <div className="grid grid-cols-5 py-2">
          <button
            onClick={() => router.push('/operator/dashboard')}
            className="flex flex-col items-center py-2 text-blue-600"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">홈</span>
          </button>

          <button
            onClick={() => router.push('/operator/jobs/search')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-blue-600"
          >
            <Search className="w-6 h-6" />
            <span className="text-xs mt-1">작업찾기</span>
          </button>

          <button
            onClick={() => router.push('/operator/jobs')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-blue-600"
          >
            <Briefcase className="w-6 h-6" />
            <span className="text-xs mt-1">내작업</span>
          </button>

          <button
            onClick={() => router.push('/operator/messages')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-blue-600"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs mt-1">메시지</span>
          </button>

          <button
            onClick={() => router.push('/operator/profile')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-blue-600"
          >
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">프로필</span>
          </button>
        </div>
      </nav>
    </div>
  );
}