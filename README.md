# 🏪 토스 플레이스 키오스크 클론

토스 플레이스의 셀프 주문/결제 키오스크 시스템을 클론 코딩한 프로젝트입니다.

## 🎯 프로젝트 개요

- **목표**: Mock 데이터 기반 셀프 주문/결제 시스템 구현
- **기술 스택**: React + TypeScript + Zustand + TailwindCSS + Vite
- **특징**: 실제 백엔드 없이 완전한 주문 플로우 체험 가능

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 빌드

```bash
npm run build
```

## 📁 프로젝트 구조

```
src/
├── components/        # 공통 컴포넌트
│   ├── Cart/         # 장바구니 관련
│   ├── Category/     # 카테고리 관련
│   ├── Layout/       # 레이아웃 (헤더 등)
│   ├── Order/        # 주문 관련 (영수증)
│   ├── Payment/      # 결제 관련
│   └── Product/      # 상품 관련
├── pages/            # 페이지 컴포넌트
│   ├── MainPage.tsx           # 메인 (상품 선택)
│   ├── OrderPage.tsx          # 주문 확인
│   ├── PaymentPage.tsx        # 결제 수단 선택
│   ├── PaymentProcessPage.tsx # 결제 진행
│   └── CompletePage.tsx       # 주문 완료
├── store/            # Zustand 상태 관리
│   ├── cartStore.ts      # 장바구니
│   ├── orderStore.ts     # 주문
│   └── paymentStore.ts   # 결제
├── hooks/            # 커스텀 훅
├── types/            # TypeScript 타입 정의
├── mocks/            # Mock 데이터 및 API
├── constants/        # 상수
└── App.tsx           # 루트 컴포넌트
```

## 🎨 디자인 시스템

### 컬러 팔레트

- **Primary**: `#0064FF` (토스 블루)
- **Success**: `#00C853` (그린)
- **Error**: `#FF3B30` (레드)
- **Background**: `#F9FAFB`

### 타이포그래피

- **폰트**: Pretendard
- **사이즈**: 14px ~ 32px

## 📱 주요 기능

### ✅ 상품 선택 (EPIC 2)
- 카테고리별 상품 조회 (전체, 커피, 음료, 디저트, 베이커리, 브런치)
- 35개 상품 (품절 상품 포함)
- 상품 상세 모달 (수량 선택)
- 장바구니 추가

### ✅ 장바구니 관리 (EPIC 2)
- 실시간 금액 계산
- 수량 조절 (+/- 버튼, 1~99개)
- 개별/전체 삭제
- Zustand persist로 로컬 스토리지 저장

### ✅ 주문 확인 (EPIC 4)
- 주문 상품 목록 확인
- 결제 금액 요약 (상품 금액, 할인, 최종 금액)

### ✅ 결제 프로세스 (EPIC 4)
- **결제 수단 선택**: 토스페이, 카드, 네이버페이, 카카오페이, 삼성페이
- **결제 진행**:
  - 토스페이: QR 코드 스캔 (5분 타이머)
  - 카드: IC/NFC 카드 리더기
  - 간편결제: 앱 승인 대기
- Mock 결제 처리 (90% 성공률)
- 결제 실패 시 재시도 옵션

### ✅ 주문 완료 (EPIC 5)
- 성공 애니메이션 (✓ 아이콘)
- 주문번호 및 주문 정보 표시
- 디지털 영수증
- 영수증 인쇄 기능 (window.print)
- 자동 홈 복귀 (5초 카운트다운)

## 🔄 전체 플로우

```
1. 메인 페이지 (/)
   ├─ 카테고리 선택
   ├─ 상품 선택 → 상품 상세 모달
   ├─ 수량 선택 → 장바구니 담기
   └─ "주문하기" 클릭
        ↓
2. 주문 확인 (/order)
   ├─ 주문 상품 목록 확인
   ├─ 최종 금액 확인
   └─ "결제하기" 클릭
        ↓
3. 결제 수단 선택 (/payment)
   ├─ 5가지 결제 수단 중 선택
   └─ "결제 진행" 클릭
        ↓
4. 결제 진행 (/payment/process)
   ├─ 결제 수단별 UI 표시
   ├─ Mock 결제 처리 (2초)
   └─ 결제 완료
        ↓
5. 주문 완료 (/complete)
   ├─ 주문 정보 표시
   ├─ 영수증 보기
   └─ 5초 후 자동으로 메인 페이지로 이동
```

## 🔧 개발 가이드

프로젝트는 Frontend Design Guideline을 따릅니다:

### 가독성(Readability)
- ✅ Magic Number 네이밍 (`MIN_QUANTITY`, `MAX_QUANTITY`, `PAYMENT_PROCESSING_DELAY_MS`)
- ✅ 복잡한 로직 컴포넌트 분리 (`PaymentMethodSelector`, `Receipt`)
- ✅ 조건 변수 명명 (`isMinQuantity`, `hasNoItems`, `isSelected`)

### 예측가능성(Predictability)
- ✅ 표준화된 리턴 타입 (커스텀 훅: `{ data, isLoading, error }`)
- ✅ 일관된 Store 패턴 (Zustand)
- ✅ 명확한 함수명 (`createOrder`, `updatePaymentStatus`)

### 응집도(Cohesion)
- ✅ 도메인별 폴더 구조 (Cart, Category, Product, Order, Payment)
- ✅ 관련 로직 그룹화 (결제 수단별 컴포넌트 분리)
- ✅ 상수는 관련 로직과 함께 정의

### 결합도(Coupling)
- ✅ 컴포넌트 컴포지션 활용 (Props Drilling 최소화)
- ✅ Zustand로 전역 상태 관리
- ✅ 각 컴포넌트의 책임 명확히 분리

## 📊 Mock 데이터

### 상품 (35개)
- 커피: 10개 (아메리카노, 카페라떼, 카푸치노, 바닐라라떼, 카라멜 마끼아또, 콜드브루, 에스프레소, 아인슈페너, 모카*, 플랫화이트)
- 음료: 8개 (딸기라떼, 초코라떼, 녹차라떼, 자몽에이드, 레몬에이드, 유자차, 밀크쉐이크, 딸기스무디)
- 디저트: 7개 (티라미수, 치즈케이크, 초콜릿 케이크, 마카롱 세트, 쿠키 세트, 브라우니, 푸딩*)
- 베이커리: 5개 (크루아상, 베이글, 스콘, 소금빵, 식빵)
- 브런치: 5개 (에그 베네딕트, 샌드위치, 팬케이크, 와플, 아보카도 토스트)

*품절 상품

### 카테고리 (6개)
- 전체, 커피, 음료, 디저트, 베이커리, 브런치

### 결제 수단 (5개)
- 토스페이, 카드, 네이버페이, 카카오페이, 삼성페이

## 🎯 주요 기술 스택

### Core
- **React 18**: UI 라이브러리
- **TypeScript**: 타입 안정성
- **Vite**: 빌드 도구

### Styling
- **TailwindCSS**: 유틸리티 CSS
- **Pretendard Font**: 한글 웹폰트

### State Management
- **Zustand**: 가벼운 상태 관리
- **zustand/middleware**: persist 미들웨어

### Routing
- **React Router v6**: SPA 라우팅

### Utilities
- **date-fns**: 날짜 포맷팅
- **react-icons**: 아이콘 라이브러리
- **qrcode.react**: QR 코드 생성

## 🌟 주요 특징

1. **완전한 Mock 환경**: 백엔드 없이 모든 기능 체험 가능
2. **실시간 상태 동기화**: Zustand로 전역 상태 관리
3. **로컬 스토리지 저장**: 장바구니 데이터 persist
4. **토스 브랜드 디자인**: 실제 토스 디자인 시스템 적용
5. **반응형 디자인**: 키오스크 비율 (9:16) 최적화
6. **접근성 고려**: 큰 터치 영역, 명확한 버튼 레이블

## 📝 라이선스

MIT

## 👨‍💻 개발자

토스 플레이스 키오스크 클론 프로젝트

---

**Made with ❤️ and TypeScript**
