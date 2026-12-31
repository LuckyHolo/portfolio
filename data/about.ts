export type SkillCategory = {
  category: string;
  items: string;
};

export const aboutData = {
  name: '竹内 悠斗',
  enName: 'YUTO TAKEUCHI',
  bio: `HAL東京3年生竹内悠斗です。
  学校では、Web開発とプログラミングを学んでいます。
  趣味は、スロットパチンコ、推し活、ドライブなどで趣味というより好きなことが多い人間です。
  高校時代にWeb作成にはまりその延長線上で今は学んでいます。
  就活中ということでポートフォリオを作成したいなと思い作っています。`,
  skills: [
    {
      category: 'FRONTEND',
      items: 'HTML / CSS / JavaScript / TypeScript / React / Next.js',
    },
    {
      category: 'BACKEND',
      items: 'PHP / Laravel / Python (Flask) / MySQL',
    },
    {
      category: 'TOOLS & OTHERS',
      items: 'GitHub / VSCode / WordPress / Figma',
    },
  ] as SkillCategory[],
};
