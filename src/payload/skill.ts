export interface ISkill {
  languages: IItem;
  frameworksLibraries: IItem;
  toolsIDEs: IItem;
}

interface IItem {
  title: string;
  skills: string[];
}

export const skill: ISkill = {
  languages: {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'HTML/CSS', 'Dart'],
  },
  frameworksLibraries: {
    title: 'Frameworks & Libraries',
    skills: [
      'Next.js',
      'React',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'Flutter',
      'Playwright',
      'Vitest',
    ],
  },
  toolsIDEs: {
    title: 'Tools & IDEs',
    skills: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Jira',
      'Figma',
      'VS Code',
      'Cursor',
      'Claude Code',
    ],
  },
};
