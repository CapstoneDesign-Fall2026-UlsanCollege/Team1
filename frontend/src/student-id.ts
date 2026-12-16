/** Admission identity: YY + two-digit grade + blank section (0) or A-Z (1-26). Never used for transfers. */
export function studentIdPrefix(date: string, grade: string, section: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return ''
  const parsed = new Date(date + 'T00:00:00Z')
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return ''
  if (!/^\d{1,2}$/.test(grade) || Number(grade) < 1 || Number(grade) > 12) return ''
  const label = section.trim().toUpperCase()
  if (label && !/^[A-Z]$/.test(label)) return ''
  return date.slice(2, 4) + grade.padStart(2, '0') + String(label ? label.charCodeAt(0) - 64 : 0)
}
export function schoolStudentId(prefix: string, number: string): string {
  if (!/^\d{4}(?:[0-9]|1[0-9]|2[0-6])$/.test(prefix) || !/^\d{1,3}$/.test(number) || Number(number) < 1) return ''
  return prefix + number.padStart(3, '0')
}
