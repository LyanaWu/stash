export type ExperienceType = 'project' | 'decision' | 'evidence';

export type SceneType = 'review' | 'star' | 'post' | 'context';

export interface Experience {
  id: string;
  title: string;
  type: ExperienceType;
  timeStart: string;
  timeEnd: string;
  tags: string[];
  context: string;
  role: string;
  decision: string;
  challenge: string;
  action: string;
  result: string;
  reflection: string;
  rawInput: string;
  completeness: number;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  name: string;
  count: number;
}

export interface GeneratedOutput {
  experienceId: string;
  sceneType: SceneType;
  content: string;
  createdAt: string;
}

export type CollectResponse =
  | { type: 'question'; question: string; coveredDimensions: string[] }
  | { type: 'complete'; coveredDimensions: string[] };

export interface ExtractResponse {
  title: string;
  type: ExperienceType;
  timeStart: string;
  timeEnd: string;
  tags: string[];
  context: string;
  role: string;
  decision: string;
  challenge: string;
  action: string;
  result: string;
  reflection: string;
}

export const DIMENSIONS = [
  'context',
  'role',
  'decision',
  'challenge',
  'action',
  'result',
  'reflection',
] as const;

export type Dimension = (typeof DIMENSIONS)[number];

export const DIMENSION_LABELS: Record<Dimension, string> = {
  context: '背景',
  role: '角色',
  decision: '关键判断',
  challenge: '困难取舍',
  action: '行动',
  result: '结果',
  reflection: '反思',
};
