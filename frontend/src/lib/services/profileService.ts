import { BASIC_FIELDS, type BasicField } from '../config/basicQuestions';
import { FARMER_FIELDS, type FarmerField } from '../config/farmerQuestions';
import { STUDENT_FIELDS, type StudentField } from '../config/studentQuestions';
import { WOMEN_FIELDS, type WomenField } from '../config/womenQuestions';

type AnyField = BasicField | FarmerField | StudentField | WomenField;

export function getTableName(
  fieldName: string,
  sector?: string,
): string {
  if ((BASIC_FIELDS as readonly string[]).includes(fieldName))
    return 'user_basic_info';

  if (sector) {
    const sectorTable = getSectorTable(sector);
    const sectorFields = getSectorFields(sector);
    if (
      sectorTable &&
      (sectorFields as readonly string[]).includes(fieldName)
    ) {
      return sectorTable;
    }
  }

  if ((FARMER_FIELDS as readonly string[]).includes(fieldName))
    return 'farmer_profile';
  if ((STUDENT_FIELDS as readonly string[]).includes(fieldName))
    return 'student_profile';
  if ((WOMEN_FIELDS as readonly string[]).includes(fieldName))
    return 'women_profile';

  return 'user_basic_info';
}

export function getSectorTable(
  sector: string | undefined | null,
): string | null {
  if (!sector) return null;
  const s = sector.toLowerCase();
  if (s.includes('farmer')) return 'farmer_profile';
  if (s.includes('student')) return 'student_profile';
  if (s.includes('women')) return 'women_profile';
  return null;
}

export function getSectorFields(
  sector: string | undefined | null,
): readonly string[] {
  if (!sector) return [];
  const s = sector.toLowerCase();
  if (s.includes('farmer')) return FARMER_FIELDS;
  if (s.includes('student')) return STUDENT_FIELDS;
  if (s.includes('women')) return WOMEN_FIELDS;
  return [];
}

export function findFirstMissing(
  profile: Record<string, unknown>,
  fields?: readonly string[],
): string | null {
  const f = fields ?? BASIC_FIELDS;

  for (const field of f) {
    const value = profile[field];
    if (value == null) return field;
    if (typeof value === 'string' && value.trim() === '')
      return field;
  }
  return null;
}
