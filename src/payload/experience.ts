export type Description =
  | string
  | {
      main: string;
      sub: string[];
    };

export interface IExperience {
  list: {
    company: string;
    startedAt: string;
    // 없으면 재직 중(화면에 '현재'로 표시)
    endedAt?: string;
    positions: {
      title: string;
      startedAt: string;
      endedAt?: string;
      descriptions: Description[];
      skillKeywords: string[];
    }[];
  }[];
}

const experience: IExperience = {
  list: [
    {
      company: '44Labs',
      startedAt: '2025-06',
      positions: [
        {
          title: '그린판다 운영 어드민 프론트 개발 (주 개발자)',
          startedAt: '2025-06',
          descriptions: [
            '입사 후 4개월 동안 서비스 출시에 필요한 어드민 기본 화면 개발(로그인·권한, 서류·계약서·회원권 관리)',
            '세션이 유지되지 않던 인증 결함을 고치고, 로그인 4개 화면 코드를 777줄 → 195줄로 정리',
            '모든 API 호출이 거치던 레거시 계층을 PR 8건으로 나눠 걷어냄',
            '목록 화면을 공용 표 컴포넌트로 옮기며 E2E 테스트를 74건에서 185건으로 늘림',
            'PDF.js 기반 문서 뷰어와 전자계약 서명 상태·이력 화면 개발',
          ],
          skillKeywords: [
            'Next.js',
            'React',
            'TypeScript',
            'TanStack Query',
            'Zustand',
            'React Hook Form',
            'Tailwind CSS',
            'Playwright',
            'PDF.js',
          ],
        },
        {
          title: '그린판다 공식 사이트 Next.js 이전',
          startedAt: '2026-10',
          endedAt: '2026-11',
          descriptions: [
            '사이트 빌더(아임웹)에 있던 공식 사이트와 프로모션 페이지를 Next.js로 이전',
            '4개 페이지를 운영 사이트와 PC·MO로 비교해 픽셀 차이 0% 확인(이미지 최적화를 끈 빌드 기준)',
            '이미지 용량 축소: 문의 페이지 첫 화면 14MB → 257KB',
            'Next.js 이미지 요청이 응답 없이 멈추는 문제를 재현해 고침(같은 조건에서 멈춘 요청 150개 → 0개)',
          ],
          skillKeywords: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'GTM',
            'Playwright',
          ],
        },
        {
          title: '회원권 명의개서 전자접수 서비스(신규 B2B) 웹 프론트 개발',
          startedAt: '2026-09',
          descriptions: [
            '프론트엔드 초기 기반 설계: 폼·상태 관리·목록 필터 규약을 정하고 자동 검사로 강제',
            '디자인 시스템을 옮기고, 디자인 토큰을 Figma 변수와 같은 이름·값으로 맞춤',
            '휴대폰으로 여러 쪽을 찍어 PDF 한 파일로 올리는 서류 업로드 개발',
            '테스트 파일 131개 작성',
          ],
          skillKeywords: [
            'Next.js',
            'TypeScript',
            'React Hook Form',
            'Zod',
            'Zustand',
            'TanStack Query',
            'Vitest',
            'Playwright',
          ],
        },
        {
          title: '그린판다 웹·앱 프론트 개발',
          startedAt: '2026-01',
          descriptions: [
            'OneLink 브리지·딥링크 페이지와 골프장 채널 랜딩, GTM 이벤트 개발',
            '가입 동의 개편(마케팅 활용·광고 수신 동의 분리)과 약관 개정 공지',
            'Flutter 앱: 입찰 정책 적용, 계산기 화면에서 바로 입찰하는 기능 개발',
          ],
          skillKeywords: [
            'Next.js',
            'TypeScript',
            'GTM',
            'OneLink',
            'Flutter',
            'Dart',
          ],
        },
      ],
    },
    {
      company: 'BPMG',
      startedAt: '2023-01',
      endedAt: '2024-11',
      positions: [
        {
          title: '테일즈런너 웹 프론트 개발',
          startedAt: '2024-08',
          endedAt: '2024-11',
          descriptions: [
            '커뮤니티 웹의 게시판 페이지(런너·창작·길드·토론 게시판, 크리에이터 신청) 개발과 유지보수',
            '운영 정책에 따른 유저 상태 변경과 데이터 처리(신고 처리, 글·댓글 삭제, 영구 제재)',
            'React Router의 loader로 점검 상태 API를 확인해 점검 중·완료 상태를 처리하는 기능 개발',
            '2주 단위로 반복되는 이벤트 페이지의 공통 레이아웃을 설계하고, 이벤트별 API 연동과 비동기 데이터 처리 구현',
          ],
          skillKeywords: [
            'React',
            'JavaScript',
            'Tailwind CSS',
            'SWR',
            'Git',
          ],
        },
        {
          title: '테일즈런너 어드민 프론트 개발',
          startedAt: '2024-01',
          endedAt: '2024-08',
          descriptions: [
            '어드민 페이지 전반의 개발과 유지보수',
            'CRUD 화면에 쓰는 공통 컴포넌트 설계·구현',
            'React Hook Form으로 폼 유효성 검사와 제출 처리',
            'TanStack Query로 서버 데이터 조회·갱신 관리',
          ],
          skillKeywords: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'TanStack Query',
            'Jotai',
            'Git',
          ],
        },
        {
          title: 'Kmint 앱 프론트 개발',
          startedAt: '2023-06',
          endedAt: '2023-12',
          descriptions: [
            '튜토리얼·설정 페이지 개발',
            '공통 컴포넌트(Modal, Toast, BottomSheet, pageLayout) 구현을 주로 맡음',
          ],
          skillKeywords: ['Flutter', 'Dart', 'Git'],
        },
        {
          title: 'PLWI 미니앱 프론트 개발',
          startedAt: '2023-02',
          endedAt: '2023-06',
          descriptions: [
            '블록체인 코인으로 게임 아이템을 사는 상점 미니앱 개발(사용자 5,000명 이상)',
            '회사 자체 프레임워크(Gemkit) 기반으로 개발',
          ],
          skillKeywords: ['JavaScript', 'Git'],
        },
      ],
    },
  ],
};

export default experience;
