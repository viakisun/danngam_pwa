'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  Truck,
  Wrench,
  Edit2,
  Trash2,
  MoreVertical,
  Calendar,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface Equipment {
  id: string;
  name: string;
  type: string;
  model: string;
  manufacturer?: string;
  year?: number;
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'BROKEN';
  hourlyRate?: number;
  dailyRate?: number;
  notes?: string;
  lastMaintenance?: string;
  nextMaintenance?: string;
  createdAt: string;
}

export default function EquipmentPage() {
  const router = useRouter();
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');

      // TODO: API 호출로 실제 데이터 가져오기
      // const response = await fetch('/api/operator/equipment', {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // const data = await response.json();

      // 임시 데이터
      const mockData: Equipment[] = [
        {
          id: '1',
          name: '트랙터 A',
          type: '트랙터',
          model: 'TG7000',
          manufacturer: '대동',
          year: 2022,
          status: 'AVAILABLE',
          hourlyRate: 50000,
          dailyRate: 350000,
          notes: '논/밭 경운 가능',
          lastMaintenance: '2024-09-15',
          nextMaintenance: '2024-12-15',
          createdAt: '2024-01-10',
        },
        {
          id: '2',
          name: '콤바인',
          type: '콤바인',
          model: 'DC105',
          manufacturer: '국제',
          year: 2021,
          status: 'AVAILABLE',
          hourlyRate: 80000,
          dailyRate: 500000,
          notes: '벼 수확 전용',
          lastMaintenance: '2024-08-20',
          nextMaintenance: '2024-11-20',
          createdAt: '2024-01-15',
        },
        {
          id: '3',
          name: '이앙기',
          type: '이앙기',
          model: 'VP8',
          manufacturer: '아세아',
          year: 2023,
          status: 'IN_USE',
          hourlyRate: 40000,
          dailyRate: 280000,
          notes: '8조 이앙기',
          lastMaintenance: '2024-10-01',
          nextMaintenance: '2025-01-01',
          createdAt: '2024-02-20',
        },
        {
          id: '4',
          name: '방제기',
          type: '방제기',
          model: 'SS-3000',
          manufacturer: '성우',
          year: 2020,
          status: 'MAINTENANCE',
          hourlyRate: 30000,
          dailyRate: 200000,
          notes: '드론 방제기',
          lastMaintenance: '2024-07-10',
          nextMaintenance: '2024-10-10',
          createdAt: '2024-03-05',
        },
      ];

      setEquipment(mockData);
    } catch (error) {
      console.error('Failed to fetch equipment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEquipment = async (equipmentId: string) => {
    if (confirm('정말 이 장비를 삭제하시겠습니까?')) {
      try {
        // TODO: API 호출로 삭제 처리
        // await fetch(`/api/operator/equipment/${equipmentId}`, {
        //   method: 'DELETE',
        //   headers: { Authorization: `Bearer ${token}` }
        // });

        setEquipment(equipment.filter(item => item.id !== equipmentId));
        setSelectedEquipment(null);
      } catch (error) {
        console.error('Failed to delete equipment:', error);
        alert('장비 삭제에 실패했습니다.');
      }
    }
  };

  const getEquipmentIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      '트랙터': '🚜',
      '콤바인': '🌾',
      '이앙기': '🌱',
      '방제기': '✈️',
      '경운기': '🚜',
      '관리기': '⚙️',
      '트럭': '🚚',
      '기타': '🔧',
    };
    return icons[type] || '🔧';
  };

  const getStatusBadge = (status: Equipment['status']) => {
    const badges = {
      AVAILABLE: { label: '사용가능', className: 'bg-green-100 text-green-700' },
      IN_USE: { label: '사용중', className: 'bg-blue-100 text-blue-700' },
      MAINTENANCE: { label: '정비중', className: 'bg-yellow-100 text-yellow-700' },
      BROKEN: { label: '고장', className: 'bg-red-100 text-red-700' },
    };
    return badges[status];
  };

  const filteredEquipment = filterStatus === 'ALL'
    ? equipment
    : equipment.filter(item => item.status === filterStatus);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* 헤더 */}
      <header className="bg-white shadow-sm">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold">장비 관리</h1>
          </div>
          <Link
            href="/operator/equipment/new"
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <main className="px-4 py-6">
        {/* 통계 카드 */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-neutral-600">전체 장비</p>
              <p className="text-2xl font-bold text-neutral-900">{equipment.length}대</p>
            </div>
            <div>
              <p className="text-sm text-neutral-600">사용 가능</p>
              <p className="text-2xl font-bold text-green-600">
                {equipment.filter(e => e.status === 'AVAILABLE').length}대
              </p>
            </div>
          </div>
        </div>

        {/* 상태 필터 */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'ALL'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            전체 ({equipment.length})
          </button>
          <button
            onClick={() => setFilterStatus('AVAILABLE')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'AVAILABLE'
                ? 'bg-green-600 text-white'
                : 'bg-white text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            사용가능 ({equipment.filter(e => e.status === 'AVAILABLE').length})
          </button>
          <button
            onClick={() => setFilterStatus('IN_USE')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'IN_USE'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            사용중 ({equipment.filter(e => e.status === 'IN_USE').length})
          </button>
          <button
            onClick={() => setFilterStatus('MAINTENANCE')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              filterStatus === 'MAINTENANCE'
                ? 'bg-yellow-600 text-white'
                : 'bg-white text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            정비중 ({equipment.filter(e => e.status === 'MAINTENANCE').length})
          </button>
        </div>

        {/* 장비 목록 */}
        {filteredEquipment.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Wrench className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">
              {filterStatus === 'ALL' ? '등록된 장비가 없습니다' : '해당 상태의 장비가 없습니다'}
            </h2>
            <p className="text-sm text-neutral-600 mb-6">
              {filterStatus === 'ALL' && '보유하신 농기계를 등록하고 관리해보세요'}
            </p>
            {filterStatus === 'ALL' && (
              <Link
                href="/operator/equipment/new"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>첫 장비 등록하기</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEquipment.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                        {getEquipmentIcon(item.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-neutral-900">{item.name}</h3>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusBadge(item.status).className}`}>
                            {getStatusBadge(item.status).label}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600">
                          {item.manufacturer} {item.model} {item.year && `(${item.year}년)`}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedEquipment(selectedEquipment === item.id ? null : item.id)}
                      className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-5 h-5 text-neutral-600" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-neutral-600">시간당</p>
                      <p className="font-medium text-neutral-900">
                        {item.hourlyRate ? `₩${item.hourlyRate.toLocaleString()}` : '-'}
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-600">일당</p>
                      <p className="font-medium text-neutral-900">
                        {item.dailyRate ? `₩${item.dailyRate.toLocaleString()}` : '-'}
                      </p>
                    </div>
                  </div>

                  {item.nextMaintenance && (
                    <div className="mt-3 p-3 bg-amber-50 rounded-lg flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      <p className="text-sm text-amber-700">
                        다음 정비: {new Date(item.nextMaintenance).toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  {item.notes && (
                    <div className="mt-3 p-3 bg-neutral-50 rounded-lg">
                      <p className="text-sm text-neutral-600">{item.notes}</p>
                    </div>
                  )}

                  {/* 액션 메뉴 */}
                  {selectedEquipment === item.id && (
                    <div className="mt-4 pt-4 border-t border-neutral-200 flex gap-2">
                      <button
                        onClick={() => router.push(`/operator/equipment/${item.id}/edit`)}
                        className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span>수정</span>
                      </button>
                      <button
                        onClick={() => {
                          // TODO: 상태 변경 API 호출
                          alert('상태 변경 기능은 준비중입니다.');
                        }}
                        className="flex-1 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>상태변경</span>
                      </button>
                      <button
                        onClick={() => handleDeleteEquipment(item.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 추가 정보 */}
        <div className="mt-8 p-4 bg-blue-50 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">장비 관리 팁</h3>
              <p className="text-sm text-blue-700">
                정기적인 점검과 정비 기록을 관리하면 장비 수명이 늘어나고 작업 중 고장을 예방할 수 있습니다.
                장비별 가동 시간과 수익을 기록해보세요.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}