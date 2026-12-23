export type CdsQuestion = { id: string; question: string; options: string[]; answer: number; explanation?: string };
export type CdsChapter = { chapter: string; slug: string; questions: CdsQuestion[] };
export type CdsChapterMeta = { slug: string; chapter: string; count: number };
export type CdsManifest = { chapters: CdsChapterMeta[] };
