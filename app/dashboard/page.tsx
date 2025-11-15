'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Map,
  Wrench,
  Briefcase,
  MessageSquare,
  User,
  Plus,
  Search,
  Calendar,
  TrendingUp,
  Users,
  Clock,
  ChevronRight,
  MapPin,
  Wheat,
  Truck,
  Star,
  DollarSign,
  ArrowUpDown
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
  operatorProfile?: {
    businessName: string;
    businessType: string;
    baseLocation: string;
    serviceRadius: number;
    serviceAreas: string[];
  };
}

export default function CombinedDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [activeRole, setActiveRole] = useState<'FARMER' | 'OPERATOR'>('FARMER');
  const [farmerStats, setFarmerStats] = useState({
    activeJobs: 0,
    completedJobs: 0,
    totalFields: 0,
    upcomingWork: 0,
  });
  const [operatorStats, setOperatorStats] = useState({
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

    // 역할이 BOTH가 아니면 해당 대시보드로 리다이렉트
    if (parsedUser.role === 'FARMER') {
      router.push('/farmer/dashboard');
    } else if (parsedUser.role === 'OPERATOR') {
      router.push('/operator/dashboard');
    }

    // 통계 데이터 가져오기 (추후 API 연동)
    fetchDashboardStats();
  }, [router]);

  const fetchDashboardStats = async () => {
    // TODO: API 호출로 실제 데이터 가져오기
    setFarmerStats({
      activeJobs: 2,
      completedJobs: 15,
      totalFields: 3,
      upcomingWork: 1,
    });

    setOperatorStats({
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* 헤더 */}
      <header className="bg-white shadow-sm">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">
                안녕하세요, {user.name}님
              </h1>
              <p className="text-sm text-neutral-600 mt-1">
                농가 & 작업자 통합 대시보드
              </p>
            </div>
            <button
              onClick={() => router.push('/profile')}
              className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
            >
              <User className="w-6 h-6 text-neutral-700" />
            </button>
          </div>

          {/* 역할 전환 탭 */}
          <div className="flex gap-2 bg-neutral-100 rounded-lg p-1">
            <button
              onClick={() => setActiveRole('FARMER')}
              className={`flex-1 py-2 px-3 rounded-md font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                activeRole === 'FARMER'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Wheat className="w-4 h-4" />
              <span>농가</span>
            </button>
            <button
              onClick={() => setActiveRole('OPERATOR')}
              className={`flex-1 py-2 px-3 rounded-md font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                activeRole === 'OPERATOR'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>작업자</span>
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* 농가 대시보드 */}
        {activeRole === 'FARMER' && (
          <>
            {/* 통계 카드 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <Briefcase className="w-8 h-8 text-emerald-600" />
                  <span className="text-2xl font-bold text-neutral-900">{farmerStats.activeJobs}</span>
                </div>
                <p className="text-sm text-neutral-600">진행중인 작업</p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <span className="text-2xl font-bold text-neutral-900">{farmerStats.upcomingWork}</span>
                </div>
                <p className="text-sm text-neutral-600">예정된 작업</p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <MapPin className="w-8 h-8 text-orange-600" />
                  <span className="text-2xl font-bold text-neutral-900">{farmerStats.totalFields}</span>
                </div>
                <p className="text-sm text-neutral-600">등록된 포장</p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                  <span className="text-2xl font-bold text-neutral-900">{farmerStats.completedJobs}</span>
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

            {/* 농가 메뉴 */}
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
              </div>
            </div>
          </>
        )}

        {/* 작업자 대시보드 */}
        {activeRole === 'OPERATOR' && (
          <>
            {/* 수익 및 평점 카드 */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-blue-100 text-sm">이번 달 수익</p>
                  <p className="text-3xl font-bold mt-1">
                    ₩{operatorStats.monthlyEarnings.toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold">{operatorStats.rating}</span>
                  </div>
                  <p className="text-blue-100 text-sm">평균 평점</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold">{operatorStats.activeJobs}</p>
                  <p className="text-blue-100 text-xs">진행중</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{operatorStats.upcomingWork}</p>
                  <p className="text-blue-100 text-xs">예정</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{operatorStats.completedJobs}</p>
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

            {/* 작업자 메뉴 */}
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
              </div>
            </div>
          </>
        )}

        {/* 공통 섹션 - 최근 활동 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">최근 활동</h2>
          </div>

          <div className="p-4 space-y-3">
            {activeRole === 'FARMER' ? (
              <>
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
              </>
            ) : (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900">밭 경운 작업을 완료했습니다</p>
                    <p className="text-xs text-neutral-600 mt-1">1일 전</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900">새로운 작업 요청을 받았습니다</p>
                    <p className="text-xs text-neutral-600 mt-1">2일 전</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* 하단 네비게이션 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200">
        <div className="grid grid-cols-5 py-2">
          <button
            onClick={() => router.push('/dashboard')}
            className={`flex flex-col items-center py-2 ${
              activeRole === 'FARMER' ? 'text-emerald-600' : 'text-blue-600'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">홈</span>
          </button>

          <button
            onClick={() => activeRole === 'FARMER'
              ? router.push('/farmer/fields')
              : router.push('/operator/jobs/search')
            }
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            {activeRole === 'FARMER' ? <Map className="w-6 h-6" /> : <Search className="w-6 h-6" />}
            <span className="text-xs mt-1">{activeRole === 'FARMER' ? '포장' : '작업찾기'}</span>
          </button>

          <button
            onClick={() => activeRole === 'FARMER'
              ? router.push('/farmer/jobs')
              : router.push('/operator/jobs')
            }
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            <Briefcase className="w-6 h-6" />
            <span className="text-xs mt-1">{activeRole === 'FARMER' ? '작업' : '내작업'}</span>
          </button>

          <button
            onClick={() => router.push('/messages')}
            className="flex flex-col items-center py-2 text-neutral-600 hover:text-emerald-600"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs mt-1">메시지</span>
          </button>

          <button
            onClick={() => router.push('/profile')}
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