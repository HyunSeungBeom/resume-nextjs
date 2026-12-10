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
      summary: 'KBO 경기 승부 예보와 팀별 팬 게시판(1인 개발)',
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
        'Claude Code로 API·웹·앱을 혼자 만들고, CLAUDE.md에 작업 규칙과 검사 방법을 정해 둠',
        '일부러 버그를 심은 변형 21종으로 테스트가 실제로 실패하는지 확인(뮤테이션 테스트)',
        '검증용 컨테이너가 운영 DB에 붙어 경기 결과를 덮어쓴 사고에서 683건을 복구하고, 수집 출처를 확인하는 가드 추가',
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
      summary: '한 버튼으로 치는 브라우저 야구 타격 게임(1인 개발, 운영 중)',
      startedAt: '2026-10',
      links: [
        { label: '서비스', href: 'https://walkoff.kr' },
        { label: 'GitHub', href: 'https://github.com/HyunSeungBeom/walkoff' },
      ],
      descriptions: [
        'Claude Code로 6주 동안 커밋 175건을 쌓으며, 골든 기록 비교 테스트와 Playwright를 통과해야 배포되도록 구성',
        'Cloudflare Workers·D1로 로그인·랭킹 서버를 무료 한도 안에서 운영',
        '다음 날 재방문율이 떨어지는 것을 보고, 새 기능 추가를 멈추고 이용자를 모으는 쪽으로 우선순위를 바꿈',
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
