'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Map,
  Briefcase,
  MessageSquare,
  User,
  Plus,
  Calendar,
  TrendingUp,
  Users,
  Clock,
  ChevronRight,
  MapPin,
  Wheat
} from 'lucide-react';

interface UserData {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: string;
  farmerProfile?: {
    farmName: string;
    location: string;
    totalArea: number;
    mainCrops: string[];
  };
}

export default function FarmerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [stats, setStats] = useState({
    activeJobs: 0,
    completedJobs: 0,
    totalFields: 0,
    upcomingWork: 0,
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
      activeJobs: 2,
      completedJobs: 15,
      totalFields: 3,
      upcomingWork: 1,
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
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
                {user.farmerProfile?.farmName || '농장'}
              </p>
            </div>
            <button
              onClick={() => router.push('/farmer/profile')}
              className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
            >
              <User className="w-6 h-6 text-neutral-700" />
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* 통계 카드 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Briefcase className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold text-neutral-900">{stats.activeJobs}</span>
            </div>
            <p className="text-sm text-neutral-600">진행중인 작업</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-neutral-900">{stats.upcomingWork}</span>
            </div>
            <p className="text-sm text-neutral-600">예정된 작업</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold text-neutral-900">{stats.totalFields}</span>
            </div>
            <p className="text-sm text-neutral-600">등록된 포장</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold text-neutral-900">{stats.completedJobs}</span>
            </div>
            <p className="text-sm text-neutral-600">완료된 작업</p>
          </div>
        </div>

        {/* 빠른 작업 버튼 */}
        <div className="bg-emerald-600 rounded-xl p-6 text-white">
          <h2 className="text-lg font-semibold mb-4">빠른 작업 요청</h2>
          <button
            onClick={() => router.push('/farmer/jobs/new')}
            className="w-full bg-white text-emerald-600 py-3 rounded-lg font-medium hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>새 작업 요청하기</span>
          </button>
        </div>

        {/* 메뉴 섹션 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">농장 관리</h2>
          </div>

          <div className="divide-y divide-neutral-200">
            <Link
              href="/farmer/fields"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Wheat className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">포장 관리</p>
                  <p className="text-sm text-neutral-600">농장의 포장 정보 관리</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>

            <Link
              href="/farmer/jobs"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">작업 관리</p>
                  <p className="text-sm text-neutral-600">요청한 작업 확인 및 관리</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>

            <Link
              href="/farmer/schedule"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">작업 일정</p>
                  <p className="text-sm text-neutral-600">예정된 작업 일정 확인</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>

            <Link
              href="/farmer/operators"
              className="flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">작업자 찾기</p>
                  <p className="text-sm text-neutral-600">근처 작업자 검색</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </Link>
          </div>
        </div>

        {/* 최근 활동 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">최근 활동</h2>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">논 제초 작업이 완료되었습니다</p>
                <p className="text-xs text-neutral-600 mt-1">2일 전</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">새로운 작업 요청이 승인되었습니다</p>
                <p className="text-xs text-neutral-600 mt-1">3일 전</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900">김농부님이 작업 신청을 했습니다</p>
                <p className="text-xs text-neutral-600 mt-1">5일 전</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 하단 네비게이션 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200">
        <div className="grid grid-cols-5 py-2">
          <button
            onClick={() => router.push('/farmer/dashboard')}
            className="flex flex-col items-center py-2 text-emerald-600"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">홈</span>
          </button>

          <button
            onClick={() => router.push('/farmer/fields')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            <Map className="w-6 h-6" />
            <span className="text-xs mt-1">포장</span>
          </button>

          <button
            onClick={() => router.push('/farmer/jobs')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            <Briefcase className="w-6 h-6" />
            <span className="text-xs mt-1">작업</span>
          </button>

          <button
            onClick={() => router.push('/farmer/messages')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs mt-1">메시지</span>
          </button>

          <button
            onClick={() => router.push('/farmer/profile')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">프로필</span>
          </button>
        </div>
      </nav>
    </div>
  );
}