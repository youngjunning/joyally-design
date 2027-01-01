export const modes: readonly {id: string; label: string}[]
export function applicationTask(
  category: {label: string; brief: string},
  work: {goal: string; design: string},
  mode?: string,
  custom?: string
): string
