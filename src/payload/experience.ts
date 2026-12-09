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
            '입사 후 4개월 동안 서비스 출시에 필요한 어드민 기본 화면 개발(로그인과 역할별 접근 제어, 3단 메뉴, 명의변경 현황, 서류·계약서·회원권 관리)',
            {
              main: '로그인·인증 영역 정리: 로그인 4개 화면 코드 777줄 → 195줄(-75%)',
              sub: [
                '세션이 유지되지 않던 결함(쿠키 키 불일치, 거꾸로 된 갱신 조건)과 서브도메인 주소가 두 번 붙는 버그 수정',
                '흩어져 있던 인증 저장 로직을 모듈 하나로 모으고, 공용 입력 칸(인증번호 6칸 붙여넣기 자동 분배, CapsLock 안내)과 react-hook-form으로 화면을 다시 작성',
              ],
            },
            {
              main: '모든 API 호출이 거치던 레거시 계층을 PR 8건으로 나눠 걷어냄',
              sub: [
                '옛 파일을 동결해 새 호출을 막고, 주문·결제 → 공지 → 워크스페이스 → 파트너 → 인증 순서로 도메인 모듈에 옮김(영향이 큰 인증은 마지막)',
                '404 응답에도 하던 자동 재시도를 5xx에서만 하도록 고치고, 참조가 0건인 것을 확인한 뒤 옛 계층 삭제',
              ],
            },
            {
              main: '목록 화면을 공용 표 컴포넌트로 옮기며 e2e 테스트 74건 → 185건',
              sub: [
                '빈 목록 안내를 표 안의 안내 행으로 통일하고, 필요 없어진 정렬 설정 146곳 삭제',
              ],
            },
            'PDF.js 기반 공용 문서 뷰어(25~400% 확대, 회전, 단축키)와 전자계약 서명 상태·이력 화면 개발, 칸별 정규식 검사를 Web Worker에서 돌리고 0.5초를 넘는 정규식은 막아 화면 멈춤 방지',
          ],
          skillKeywords: [
            'Next.js',
            'React',
            'TypeScript',
            'TanStack Query',
            'zustand',
            'react-hook-form',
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
            {
              main: '사이트 빌더(아임웹)에 있던 공식 사이트와 프로모션 페이지를 Next.js로 이전',
              sub: [
                '서버 렌더링 앱과 정적 앱, 공용 패키지로 나누고 GTM·OneLink 등 기존 트래킹을 그대로 맞춤',
                '4개 페이지를 PC·MO로 운영 사이트와 비교해 픽셀 차이 0% 확인(이미지 최적화를 끈 빌드 기준)',
                '이미지 용량 축소: 문의 페이지 첫 화면 14MB PNG → 257KB WebP, 아이콘 3개 2.37MB → 57KB',
                '트래킹 단위 테스트 40건과 페이지별 e2e 작성',
              ],
            },
            {
              main: 'Next.js 이미지 최적화 요청이 응답 없이 멈추는 문제 해결: 같은 조건에서 멈춘 요청 150개 → 0개',
              sub: [
                '요청이 중간에 끊긴 뒤 같은 이미지를 다시 요청하면 끝나지 않는 현상을 화면 폭별 e2e로 좁히고 컨테이너에서 재현',
                'Next.js 16.4.0의 수정을 쓰던 16.2.1에 패치로 적용하고, 빌드 검사에 「끊긴 뒤 다시 요청하면 10초 안에 200 응답」 확인 추가',
              ],
            },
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
            {
              main: '프론트엔드 초기 기반 설계',
              sub: [
                '폼·전역 상태·서버 상태·목록 필터 규약(react-hook-form, zustand, TanStack Query, URL 쿼리)을 문서로 정하고 자동 검사로 강제',
                '와이어프레임의 디자인 시스템을 옮기고 카탈로그 검증 페이지 작성, 안 쓰는 의존성을 정리해 21개 → 9개',
              ],
            },
            '비로그인 진입 시 로그인 화면으로 보내는 시점을 앞당겨 셸 JS(163kB)와 사용자 조회 요청을 기다리지 않게 함',
            '목록 11개 화면의 정렬을 서버 정렬 키에 연결하고 기대값 대조 테스트 추가',
            '휴대폰으로 여러 쪽을 찍어 PDF 한 파일로 합쳐 올리는 서류 업로드 개발',
            '디자인 토큰을 Figma 변수와 같은 이름·값으로 맞춤, 테스트 파일 131개 작성',
          ],
          skillKeywords: [
            'Next.js',
            'TypeScript',
            'react-hook-form',
            'zod',
            'zustand',
            'TanStack Query',
            'Vitest',
            'Playwright',
          ],
        },
        {
          title: '그린판다 웹·앱 프론트 개발',
          startedAt: '2026-01',
          descriptions: [
            'OneLink 브릿지·딥링크 페이지와 골프장 채널 랜딩, GTM 이벤트 개발',
            '가입 동의 개편(마케팅 활용·광고 수신 동의 분리)과 약관 개정 공지',
            'Flutter 앱: 입찰 정책 적용, 계산기 화면에서 바로 입찰',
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
            '커뮤니티 웹의 중심인 게시판 페이지(런너게시판, 창작게시판, 길드게시판, 토론게시판, 크리에이터신청) 개발 및 유지보수',
            '운영 정책에 따른 유저 상태 변경 및 데이터 처리(신고처리, 글/댓글 삭제, 영구제재)',
            'React Router의 loader를 활용하여 백엔드에서 제공된 API를 통해 서비스의 유지보수 상태를 실시간으로 감지 및 처리(점검기능, 점검완료, 점검중)',
            {
              main: '이벤트 페이지 레이아웃화 및 개발',
              sub: [
                '반복적으로 진행되는 2주 단위 이벤트 페이지를 위한 공통 레이아웃 설계 및 구현',
                '이벤트별 요구사항에 따른 API 통신 및 비동기 데이터 처리 구현',
              ],
            },
          ],
          skillKeywords: [
            'React.js',
            'JavaScript',
            'TailwindCSS',
            'SWR',
            'Git',
          ],
        },
        {
          title: '테일즈런너 어드민 프론트 개발',
          startedAt: '2024-01',
          endedAt: '2024-08',
          descriptions: [
            '전반적인 어드민 페이지 개발 및 유지보수',
            'CRUD 기능을 위한 공통 컴포넌트 설계 및 구현',
            'React-hook-form을 활용한 폼 유효성 검사 및 제출 처리',
            'Tanstack-Query를 활용한 데이터 관리 및 상태 업데이트',
          ],
          skillKeywords: [
            'React.js',
            'TypeScript',
            'TailwindCSS',
            'Tanstack-Query',
            'Jotai',
            'Git',
          ],
        },
        {
          title: 'Kmint 앱 프론트 개발',
          startedAt: '2023-06',
          endedAt: '2023-12',
          descriptions: [
            '튜토리얼 페이지, 설정 페이지 개발',
            '공통 컴포넌트화 주 구현(Modal, Toast, BottomSheet, pageLayout)',
          ],
          skillKeywords: ['Flutter', 'Dart', 'Git'],
        },
        {
          title: 'PLWI 미니앱 프론트 개발',
          startedAt: '2023-02',
          endedAt: '2023-06',
          descriptions: [
            '회사 자체적으로 만든 프레임워크 Gemkit으로 개발',
            '게임 상점 페이지로 블록체인 코인으로 게임 아이템을 구매 할 수 있도록 하는 앱서비스',
            '사용자 수 5000명 이상',
          ],
          skillKeywords: ['JavaScript', 'Git'],
        },
      ],
    },
  ],
};

export default experience;
