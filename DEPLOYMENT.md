# 🚀 배포 가이드 (Deployment Guide)

## 빠른 시작 (Quick Start)

### 1. Vercel 배포 (추천 - 무료)

가장 쉽고 빠른 방법입니다.

**단계:**

1. GitHub에 코드 업로드
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/farmwork-au.git
   git push -u origin main
   ```

2. Vercel 배포
   - https://vercel.com 접속
   - "Import Project" 클릭
   - GitHub 레포지토리 선택
   - "Deploy" 클릭

3. 완료!
   - 자동으로 빌드 및 배포
   - URL 제공 (예: `farmwork-au.vercel.app`)
   - 커스텀 도메인 연결 가능

**커스텀 도메인 설정:**
```
Vercel Dashboard → Settings → Domains
→ Add Domain: farmwork.com.au
→ DNS 레코드 업데이트 (Vercel이 안내)
```

---

## 웹 + 앱 동시 배포 전략

### 옵션 1: PWA만 사용 (추천 ✅)

**장점:**
- 코드 1개로 웹 + 앱 모두 커버
- 업데이트 즉시 반영
- 앱스토어 수수료 없음

**사용법:**
1. Vercel/Netlify에 배포
2. 사용자에게 안내:
   - iOS: Safari에서 "홈 화면에 추가"
   - Android: Chrome 자동 설치 배너

**배포 후 확인:**
```bash
# Lighthouse PWA 점수 확인
npm install -g lighthouse
lighthouse https://your-domain.com.au --view
```

---

### 옵션 2: PWA + 네이티브 앱 (Capacitor)

앱스토어에 정식 등록하려면:

**1. Capacitor 추가:**
```bash
npm install @capacitor/core @capacitor/cli
npx cap init "FarmWork" "com.via.farmwork"
```

**2. 플랫폼 추가:**
```bash
npx cap add ios
npx cap add android
```

**3. 빌드 & 동기화:**
```bash
npm run build
npx cap sync
npx cap open ios      # Xcode에서 열기
npx cap open android  # Android Studio에서 열기
```

**4. 앱스토어 제출:**
- iOS: Apple Developer Program ($149/year)
- Android: Google Play Console ($25 one-time)

---

## 데이터베이스 연동

### Supabase 사용 (추천)

호주 리전 있음!

**1. Supabase 프로젝트 생성:**
- https://supabase.com 가입
- New Project → 리전: Sydney (ap-southeast-2)

**2. 패키지 설치:**
```bash
npm install @supabase/supabase-js
```

**3. 환경 변수 설정:**
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
```

**4. 클라이언트 생성:**
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

**5. 데이터 페칭:**
```typescript
// app/page.tsx
const { data: jobs } = await supabase
  .from('jobs')
  .select('*')
  .eq('status', 'active');
```

**테이블 스키마 예시:**
```sql
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  crop TEXT,
  location TEXT NOT NULL,
  price_aud DECIMAL,
  area_acres DECIMAL,
  preferred_window TEXT,
  details TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  status TEXT DEFAULT 'active'
);

CREATE INDEX idx_jobs_category ON jobs(category);
CREATE INDEX idx_jobs_location ON jobs(location);
```

---

## 인증 시스템 추가

### NextAuth.js

```bash
npm install next-auth
```

```typescript
// app/api/auth/[...nextauth]/route.ts
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

---

## 성능 최적화

### 1. 이미지 최적화
```typescript
import Image from 'next/image';

<Image
  src="/farm.jpg"
  width={800}
  height={600}
  alt="Farm"
  priority
/>
```

### 2. 동적 임포트
```typescript
import dynamic from 'next/dynamic';

const JobMap = dynamic(() => import('@/components/JobMap'), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});
```

### 3. 캐싱 전략
```typescript
// app/api/jobs/route.ts
export async function GET() {
  const jobs = await fetchJobs();
  
  return Response.json(jobs, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
    },
  });
}
```

---

## 모니터링 & 분석

### Vercel Analytics
```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

<Analytics />
```

### Google Analytics
```typescript
// app/layout.tsx
import Script from 'next/script';

<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
  strategy="afterInteractive"
/>
```

---

## 배포 체크리스트

### 배포 전
- [ ] 모든 환경 변수 설정
- [ ] 프로덕션 빌드 테스트 (`npm run build`)
- [ ] PWA manifest 확인
- [ ] 아이콘 파일 준비 (192x192, 512x512)
- [ ] SEO 메타데이터 설정
- [ ] Lighthouse 점수 확인 (90+)

### 배포 후
- [ ] 도메인 SSL 인증서 확인
- [ ] PWA 설치 기능 테스트 (iOS/Android)
- [ ] 모바일 반응형 확인
- [ ] 성능 모니터링 설정
- [ ] 에러 트래킹 설정 (Sentry 등)

---

## 비용 예상 (월간)

### 무료 옵션
- Vercel Hobby: $0 (100GB 대역폭)
- Supabase Free: $0 (500MB DB, 2GB 파일)
- GitHub: $0

### 프로덕션 옵션
- Vercel Pro: $20/월
- Supabase Pro: $25/월
- 커스텀 도메인: ~$15/년

**총 예상 비용:**
- 시작: $0/월
- 프로덕션: ~$45/월 + $15/년

---

## 문제 해결

### PWA가 설치되지 않음
1. HTTPS 확인 (필수)
2. manifest.json 경로 확인
3. Service Worker 등록 확인
4. 아이콘 파일 크기 확인

### 빌드 에러
```bash
# 캐시 삭제 후 재빌드
rm -rf .next
npm run build
```

### 환경 변수 안 됨
- Vercel: Dashboard → Settings → Environment Variables
- 로컬: `.env.local` 파일 확인
- 서버 재시작 필요

---

## 다음 단계

1. **사용자 인증** 추가
2. **결제 시스템** 통합 (Stripe)
3. **실시간 채팅** 구현
4. **푸시 알림** 설정
5. **GPS 위치** 기반 작업 추천

---

**필요하면 언제든 문의하세요!**
