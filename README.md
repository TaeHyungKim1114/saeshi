# SaeShi

다회용기 사용 횟수를 입력하면 최근 7일 데이터를 바탕으로 그래프와 주간 리포트를 자동 생성해주는 웹앱 MVP입니다.

## 주요 기능

- 날짜별 다회용기 사용 횟수 입력
- 최근 7일 요약 지표 (총 사용, 평균, 기록일, 연속 사용)
- 일별 막대 그래프
- 자연어 주간 리포트 및 행동 제안
- 브라우저 `localStorage` 저장 (로그인 없음)
- 샘플 데이터 불러오기

## 기술 스택

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Recharts

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 으로 접속합니다.

## GitHub 업로드

1. GitHub에서 새 저장소를 만듭니다. 예: `saeshi`
2. 프로젝트 루트에서 아래 명령을 실행합니다.

```bash
git init
git add .
git commit -m "feat: add reusable container weekly report MVP"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/saeshi.git
git push -u origin main
```

## Vercel 배포

1. [Vercel](https://vercel.com)에 로그인합니다.
2. `Add New Project`를 선택합니다.
3. GitHub 저장소를 연결하고 `Import`합니다.
4. Framework Preset은 `Next.js`로 자동 인식됩니다.
5. 별도 환경 변수 없이 `Deploy`를 누르면 배포됩니다.

배포 후 Vercel이 제공하는 URL에서 바로 사용할 수 있습니다.

## 프로젝트 구조

```text
app/
  layout.tsx          # 공통 레이아웃
  page.tsx            # 메인 페이지
components/
  dashboard.tsx       # 대시보드 컨테이너
  daily-input-form.tsx
  summary-cards.tsx
  weekly-chart.tsx
  report-card.tsx
lib/
  types.ts
  date-utils.ts
  storage.ts
  mock-data.ts
  weekly-report.ts
```

## 이후 확장 아이디어

- Supabase 연동으로 데이터 영구 저장
- 사용자 로그인
- 지난주 대비 증감률
- 월간 리포트
- 탄소 절감 추정치
