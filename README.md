# Text Completion Learning Page Recreation

이 프로젝트는 삭제된 웹페이지를 사용자가 제공한 캡처 이미지를 기반으로 최대한 그대로 복원한 결과물입니다.

## 주요 구현 사항
- **디자인 완벽 재현**: 캡처 화면의 색감(Amber/Gold), 레이아웃, 아이콘 및 스타일을 고급스럽게 구현했습니다.
- **반응형 디자인**: 모바일과 데스크탑 모두에서 최적화된 레이아웃을 제공합니다.
- **마이크로 애니메이션**: Framer Motion을 사용하여 탭 전환 및 카드 등장 시 부드러운 애니메이션 효과를 추가했습니다.
- **핵심 콘텐츠**: 명사절 접속사의 개념과 위치(주어, 목적어, 보어)를 공식 형태로 정리했습니다.

## 프로젝트 실행 방법

1. **의존성 설치**
   환경(SSL 오류 등)에 따라 다음 명령어 중 하나를 실행하세요.
   ```bash
   # 기본 설치
   npm install

   # SSL 오류(ERR_SSL_CIPHER_OPERATION_FAILED) 발생 시 (추천)
   npm install --registry https://registry.npmmirror.com --legacy-peer-deps

   # 또는
   yarn install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   # 또는
   yarn dev
   ```

3. **접속**
   브라우저에서 `http://localhost:3000`으로 접속하세요.

## 기술 스택
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
