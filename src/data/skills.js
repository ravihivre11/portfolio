export const skillGroups = [
  { label: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'JSX', 'Tailwind CSS'] },
  { label: 'Backend / Programming', skills: ['Python', 'C', 'FastAPI', 'PostgreSQL'] },
  { label: 'AI / Data', skills: ['Prompt Engineering', 'AI application development'] },
  { label: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
]

export const skills = skillGroups.flatMap((group) =>
  group.skills.map((name) => ({ name, category: group.label })),
)
