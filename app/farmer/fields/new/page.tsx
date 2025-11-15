'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  MapPin,
  Wheat,
  Square,
  FileText,
  Plus,
  X
} from 'lucide-react';

// 폼 스키마 정의
const fieldSchema = z.object({
  name: z.string().min(1, '포장 이름을 입력해주세요'),
  location: z.string().min(1, '위치를 입력해주세요'),
  area: z.number().min(0.1, '면적을 입력해주세요'),
  areaUnit: z.enum(['평', '헥타르', '㎡']),
  cropType: z.string().min(1, '재배 작물을 선택해주세요'),
  soilType: z.string().optional(),
  notes: z.string().optional(),
});

type FieldFormData = z.infer<typeof fieldSchema>;

const CROP_TYPES = [
  { value: '벼', label: '벼', icon: '🌾' },
  { value: '고추', label: '고추', icon: '🌶️' },
  { value: '배추', label: '배추', icon: '🥬' },
  { value: '무', label: '무', icon: '🥕' },
  { value: '사과', label: '사과', icon: '🍎' },
  { value: '배', label: '배', icon: '🍐' },
  { value: '포도', label: '포도', icon: '🍇' },
  { value: '딸기', label: '딸기', icon: '🍓' },
  { value: '토마토', label: '토마토', icon: '🍅' },
  { value: '감자', label: '감자', icon: '🥔' },
  { value: '고구마', label: '고구마', icon: '🍠' },
  { value: '옥수수', label: '옥수수', icon: '🌽' },
  { value: '기타', label: '기타', icon: '🌱' },
];

const SOIL_TYPES = [
  { value: '사질토', label: '사질토 (모래흙)' },
  { value: '양토', label: '양토 (중간흙)' },
  { value: '점질토', label: '점질토 (진흙)' },
  { value: '부식토', label: '부식토' },
  { value: '기타', label: '기타' },
];

export default function NewFieldPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [customCrop, setCustomCrop] = useState('');
  const [showCustomCrop, setShowCustomCrop] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FieldFormData>({
    resolver: zodResolver(fieldSchema),
    defaultValues: {
      areaUnit: '평',
      cropType: '',
      soilType: '',
    },
  });

  const selectedCropType = watch('cropType');

  const onSubmit = async (data: FieldFormData) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');

      // 기타 작물 선택 시 커스텀 입력값 사용
      if (data.cropType === '기타' && customCrop) {
        data.cropType = customCrop;
      }

      // TODO: API 호출로 포장 등록
      const response = await fetch('/api/farmer/fields', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('포장 등록에 실패했습니다');
      }

      alert('포장이 성공적으로 등록되었습니다!');
      router.push('/farmer/fields');
    } catch (error) {
      console.error('Failed to create field:', error);
      alert('포장 등록에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* 헤더 */}
      <header className="bg-white shadow-sm">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">새 포장 등록</h1>
        </div>
      </header>

      <main className="px-4 py-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* 기본 정보 섹션 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <Wheat className="w-5 h-5 text-emerald-600" />
              기본 정보
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  포장 이름 *
                </label>
                <input
                  {...register('name')}
                  type="text"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="예: 논 A구역, 밭 1번지"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  재배 작물 *
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {CROP_TYPES.map((crop) => (
                    <button
                      key={crop.value}
                      type="button"
                      onClick={() => {
                        setValue('cropType', crop.value);
                        if (crop.value === '기타') {
                          setShowCustomCrop(true);
                        } else {
                          setShowCustomCrop(false);
                          setCustomCrop('');
                        }
                      }}
                      className={`p-2 border rounded-lg text-sm font-medium transition-all ${
                        selectedCropType === crop.value
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                          : 'border-neutral-300 hover:border-neutral-400'
                      }`}
                    >
                      <span className="text-lg mr-1">{crop.icon}</span>
                      {crop.label}
                    </button>
                  ))}
                </div>

                {showCustomCrop && (
                  <input
                    type="text"
                    value={customCrop}
                    onChange={(e) => setCustomCrop(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    placeholder="작물명을 입력해주세요"
                  />
                )}

                {errors.cropType && (
                  <p className="text-red-500 text-sm mt-1">{errors.cropType.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* 위치 정보 섹션 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              위치 정보
            </h2>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                위치/주소 *
              </label>
              <input
                {...register('location')}
                type="text"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="예: 충남 논산시 연무읍 123-4"
              />
              {errors.location && (
                <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>
              )}
            </div>
          </div>

          {/* 상세 정보 섹션 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <Square className="w-5 h-5 text-emerald-600" />
              상세 정보
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  면적 *
                </label>
                <div className="flex gap-2">
                  <input
                    {...register('area', { valueAsNumber: true })}
                    type="number"
                    step="0.1"
                    className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    placeholder="예: 1000"
                  />
                  <select
                    {...register('areaUnit')}
                    className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="평">평</option>
                    <option value="㎡">㎡</option>
                    <option value="헥타르">헥타르</option>
                  </select>
                </div>
                {errors.area && (
                  <p className="text-red-500 text-sm mt-1">{errors.area.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  토질 (선택)
                </label>
                <select
                  {...register('soilType')}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="">선택하세요</option>
                  {SOIL_TYPES.map((soil) => (
                    <option key={soil.value} value={soil.value}>
                      {soil.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 추가 정보 섹션 */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              추가 정보
            </h2>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                메모 (선택)
              </label>
              <textarea
                {...register('notes')}
                rows={4}
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder="포장의 특징이나 주의사항을 입력해주세요"
              />
            </div>
          </div>

          {/* 제출 버튼 */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-3 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>등록 중...</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>포장 등록</span>
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}