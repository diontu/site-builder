// Render numbered slots ("row-1", "row-2", …) so pattern components can take one mock per item.
export async function numbered(slots: { has(n: string): boolean; render(n: string): Promise<string> }, prefix: string, count: number) {
  const out: (string | null)[] = [];
  for (let i = 1; i <= count; i++) out.push(slots.has(`${prefix}-${i}`) ? await slots.render(`${prefix}-${i}`) : null);
  return out;
}
