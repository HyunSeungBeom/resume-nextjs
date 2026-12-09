import { Description } from './experience';

export interface IProject {
  list: {
    title: string;
    summary: string;
    startedAt: string;
    // 없으면 운영 중(화면에 '현재'로 표시)
    endedAt?: string;
    links: { label: string; href: string }[];
    descriptions: Description[];
    skillKeywords: string[];
  }[];
}

const project: IProject = {
  list: [
    {
      title: '야르렁',
      summary: 'KBO 오늘 경기 승부 예보와 팀별 팬 게시판 (1인 개발)',
      startedAt: '2026-07',
      endedAt: '2026-09',
      links: [
        { label: '서비스', href: 'https://yareureong.vercel.app' },
        {
          label: 'GitHub',
          href: 'https://github.com/HyunSeungBeom/yareureong',
        },
      ],
      descriptions: [
        'Spring Boot API(계산 코어는 Java, 서비스는 Kotlin), Next.js 웹, React Native(Expo) 앱이 같은 API를 쓰는 구조',
        'log5와 홈 이점, 선발 투수 보정으로 경기별 승리 확률을 내고, 몬테카를로 시뮬레이션으로 가을야구·우승 확률 계산',
        'main에 push하면 테스트, 이미지 빌드, Render·Vercel 배포까지 자동으로 진행하고 경기 결과 수집도 자동화',
        {
          main: '검증용 컨테이너가 운영 DB에 붙어 실제 경기 결과를 가짜 점수로 덮어쓴 사고 복구',
          sub: [
            '683건을 복구하고, 수집 출처를 확인하는 가드와 배포 뒤 확인 단계를 추가',
          ],
        },
        '테스트 파일 47개, 일부러 버그를 심은 변형 21종으로 테스트가 실제로 실패하는지 확인(뮤테이션 테스트)',
      ],
      skillKeywords: [
        'Spring Boot',
        'Kotlin',
        'Java',
        'PostgreSQL',
        'Flyway',
        'Next.js',
        'TanStack Query',
        'React Native',
        'Docker',
        'GitHub Actions',
      ],
    },
    {
      title: 'walkoff',
      summary: '한 버튼으로 치는 브라우저 야구 타격 게임 (1인 개발, 운영 중)',
      startedAt: '2026-10',
      links: [
        { label: '서비스', href: 'https://walkoff.kr' },
        { label: 'GitHub', href: 'https://github.com/HyunSeungBeom/walkoff' },
      ],
      descriptions: [
        '빌드 도구 없이 브라우저 모듈로 작성하고, 의존 방향(core ← sim ← game ← view)을 검사 스크립트로 강제',
        'Cloudflare Workers·D1로 카카오 로그인, 주간 랭킹, 팀 대항전, 미션 서버를 무료 한도 안에서 운영',
        '랭킹 계산이 D1 하루 읽기 한도에 걸려 주간 요약 테이블로 바꿈',
        '6주 동안 커밋 175건, 골든 기록 비교 테스트와 Playwright를 통과해야 배포되도록 구성',
        '주간 새 기기 수와 다음 날 재방문율이 줄어드는 것을 보고, 새 기능 추가를 멈추고 이용자를 모으는 일로 우선순위를 바꿈',
      ],
      skillKeywords: [
        'JavaScript',
        'Canvas',
        'Cloudflare Workers',
        'D1',
        'Playwright',
        'GitHub Actions',
      ],
    },
  ],
};

export default project;
