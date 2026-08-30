export const BASIC_FIELDS = [
  'preferred_language',
  'age',
  'gender',
  'state',
  'district',
  'income',
  'category',
  'sector',
] as const;

export type BasicField = (typeof BASIC_FIELDS)[number];

export const FIELD_DESCRIPTIONS: Record<BasicField, string> = {
  preferred_language: 'the language they want to use for the conversation',
  age: 'their age',
  gender: 'their gender',
  state: 'the state they live in',
  district: 'their district',
  income: 'their annual family income',
  category: 'their social category (e.g., General, OBC, SC, ST)',
  sector:
    'their sector or category (choose from: Farmer, Student, Women)',
};
