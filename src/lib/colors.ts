export const getSubjectColors = (subjectName: string): { bg: string, border: string } => {
  let hash = 0;
  for (let i = 0; i < subjectName.length; i++) {
    hash = subjectName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Tailwind color classes that adapt to both light and dark mode automatically
  const themes = [
    { bg: 'bg-green-500/10 dark:bg-green-500/20', border: 'border-green-500/30 dark:border-green-500/40' },
    { bg: 'bg-blue-500/10 dark:bg-blue-500/20', border: 'border-blue-500/30 dark:border-blue-500/40' },
    { bg: 'bg-purple-500/10 dark:bg-purple-500/20', border: 'border-purple-500/30 dark:border-purple-500/40' },
    { bg: 'bg-orange-500/10 dark:bg-orange-500/20', border: 'border-orange-500/30 dark:border-orange-500/40' },
    { bg: 'bg-amber-500/10 dark:bg-amber-500/20', border: 'border-amber-500/30 dark:border-amber-500/40' },
    { bg: 'bg-teal-500/10 dark:bg-teal-500/20', border: 'border-teal-500/30 dark:border-teal-500/40' },
    { bg: 'bg-indigo-500/10 dark:bg-indigo-500/20', border: 'border-indigo-500/30 dark:border-indigo-500/40' },
    { bg: 'bg-rose-500/10 dark:bg-rose-500/20', border: 'border-rose-500/30 dark:border-rose-500/40' },
  ];
  
  const index = Math.abs(hash) % themes.length;
  return themes[index];
};
