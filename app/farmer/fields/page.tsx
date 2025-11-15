'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  MapPin,
  Wheat,
  Edit2,
  Trash2,
  MoreVertical,
  Square,
  Navigation
} from 'lucide-react';

interface Field {
  id: string;
  name: string;
  location: string;
  area: number;
  areaUnit: string;
  cropType: string;
  soilType?: string;
  notes?: string;
  createdAt: string;
}

export default function FieldsPage() {
  const router = useRouter();
  const [fields, setFields] = useState<Field[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedField, setSelectedField] = useState<string | null>(null);

  useEffect(() => {
    fetchFields();
  }, []);

  const fetchFields = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');

      // TODO: API 호출로 실제 데이터 가져오기
      // const response = await fetch('/api/farmer/fields', {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // const data = await response.json();

      // 임시 데이터
      const mockData: Field[] = [
        {
          id: '1',
          name: '논 A구역',
          location: '충남 논산시 연무읍 123-4',
          area: 3300,
          areaUnit: '평',
          cropType: '벼',
          soilType: '점질토',
          notes: '물 관리 주의 필요',
          createdAt: '2024-01-15',
        },
        {
          id: '2',
          name: '밭 B구역',
          location: '충남 논산시 연무읍 125-1',
          area: 1500,
          areaUnit: '평',
          cropType: '고추',
          soilType: '사질토',
          notes: '',
          createdAt: '2024-02-20',
        },
        {
          id: '3',
          name: '과수원',
          location: '충남 논산시 부적면 456-7',
          area: 5000,
          areaUnit: '평',
          cropType: '사과',
          soilType: '양토',
          notes: '경사지 위치',
          createdAt: '2024-03-10',
        },
      ];

      setFields(mockData);
    } catch (error) {
      console.error('Failed to fetch fields:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteField = async (fieldId: string) => {
    if (confirm('정말 이 포장을 삭제하시겠습니까?')) {
      try {
        // TODO: API 호출로 삭제 처리
        // await fetch(`/api/farmer/fields/${fieldId}`, {
        //   method: 'DELETE',
        //   headers: { Authorization: `Bearer ${token}` }
        // });

        setFields(fields.filter(field => field.id !== fieldId));
        setSelectedField(null);
      } catch (error) {
        console.error('Failed to delete field:', error);
        alert('포장 삭제에 실패했습니다.');
      }
    }
  };

  const getCropIcon = (cropType: string) => {
    const icons: { [key: string]: string } = {
      '벼': '🌾',
      '고추': '🌶️',
      '배추': '🥬',
      '무': '🥕',
      '사과': '🍎',
      '배': '🍐',
      '포도': '🍇',
      '딸기': '🍓',
      '토마토': '🍅',
      '감자': '🥔',
      '고구마': '🍠',
      '옥수수': '🌽',
    };
    return icons[cropType] || '🌱';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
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
            <h1 className="text-xl font-semibold">포장 관리</h1>
          </div>
          <Link
            href="/farmer/fields/new"
            className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <main className="px-4 py-6">
        {/* 통계 카드 */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-neutral-600">전체 포장</p>
              <p className="text-2xl font-bold text-neutral-900">{fields.length}개</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-neutral-600">총 면적</p>
              <p className="text-2xl font-bold text-neutral-900">
                {fields.reduce((sum, field) => sum + field.area, 0).toLocaleString()}평
              </p>
            </div>
          </div>
        </div>

        {/* 포장 목록 */}
        {fields.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Wheat className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">
              등록된 포장이 없습니다
            </h2>
            <p className="text-sm text-neutral-600 mb-6">
              농장의 포장을 등록하고 관리해보세요
            </p>
            <Link
              href="/farmer/fields/new"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>첫 포장 등록하기</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {fields.map((field) => (
              <div
                key={field.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-2xl">
                        {getCropIcon(field.cropType)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-neutral-900">{field.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-neutral-600 mt-1">
                          <MapPin className="w-4 h-4" />
                          <span>{field.location}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedField(selectedField === field.id ? null : field.id)}
                      className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-5 h-5 text-neutral-600" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-neutral-600">작물</p>
                      <p className="font-medium text-neutral-900">{field.cropType}</p>
                    </div>
                    <div>
                      <p className="text-neutral-600">면적</p>
                      <p className="font-medium text-neutral-900">
                        {field.area.toLocaleString()}{field.areaUnit}
                      </p>
                    </div>
                    <div>
                      <p className="text-neutral-600">토질</p>
                      <p className="font-medium text-neutral-900">{field.soilType || '-'}</p>
                    </div>
                  </div>

                  {field.notes && (
                    <div className="mt-3 p-3 bg-neutral-50 rounded-lg">
                      <p className="text-sm text-neutral-600">{field.notes}</p>
                    </div>
                  )}

                  {/* 액션 메뉴 */}
                  {selectedField === field.id && (
                    <div className="mt-4 pt-4 border-t border-neutral-200 flex gap-2">
                      <button
                        onClick={() => router.push(`/farmer/fields/${field.id}/edit`)}
                        className="flex-1 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span>수정</span>
                      </button>
                      <button
                        onClick={() => router.push(`/farmer/jobs/new?fieldId=${field.id}`)}
                        className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>작업 요청</span>
                      </button>
                      <button
                        onClick={() => handleDeleteField(field.id)}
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
            <Navigation className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">포장 관리 팁</h3>
              <p className="text-sm text-blue-700">
                포장별로 작업 이력을 관리하면 더 효율적인 농사 계획을 세울 수 있습니다.
                각 포장의 특성에 맞는 작업자를 매칭받아보세요.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}