/** Preserve ambiguous source rows for editorial review; never invent a replacement code. */
export function unambiguousClassifications<T extends { mor_code: string }>(rows: T[]) {
  const groups = new Map<string, T[]>()
  for (const row of rows) groups.set(row.mor_code, [...(groups.get(row.mor_code) ?? []), row])
  return {
    records: rows.filter(row => groups.get(row.mor_code)!.length === 1),
    conflicts: [...groups.entries()].filter(([, entries]) => entries.length > 1).map(([code, entries]) => ({ code, entries })),
  }
}
