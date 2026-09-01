export const getSubjectColors = (subjectName: string): { 
  bg: string; 
  border: string; 
  text: string; 
  badgeBg: string;
  dotColor: string;
} => {
  let hash = 0;
  for (let i = 0; i < subjectName.length; i++) {
    hash = subjectName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Modern, high-contrast, beautiful translucent card styles
  const themes = [
    { 
      bg: 'bg-blue-500/10 dark:bg-blue-500/15', 
      border: 'border-blue-500/30 dark:border-blue-500/40', 
      text: 'text-blue-700 dark:text-blue-300', 
      badgeBg: 'bg-blue-500/20 text-blue-800 dark:text-blue-200 border-blue-500/30',
      dotColor: 'bg-blue-500'
    },
    { 
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/15', 
      border: 'border-emerald-500/30 dark:border-emerald-500/40', 
      text: 'text-emerald-700 dark:text-emerald-300', 
      badgeBg: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border-emerald-500/30',
      dotColor: 'bg-emerald-500'
    },
    { 
      bg: 'bg-purple-500/10 dark:bg-purple-500/15', 
      border: 'border-purple-500/30 dark:border-purple-500/40', 
      text: 'text-purple-700 dark:text-purple-300', 
      badgeBg: 'bg-purple-500/20 text-purple-800 dark:text-purple-200 border-purple-500/30',
      dotColor: 'bg-purple-500'
    },
    { 
      bg: 'bg-amber-500/10 dark:bg-amber-500/15', 
      border: 'border-amber-500/30 dark:border-amber-500/40', 
      text: 'text-amber-700 dark:text-amber-300', 
      badgeBg: 'bg-amber-500/20 text-amber-800 dark:text-amber-200 border-amber-500/30',
      dotColor: 'bg-amber-500'
    },
    { 
      bg: 'bg-cyan-500/10 dark:bg-cyan-500/15', 
      border: 'border-cyan-500/30 dark:border-cyan-500/40', 
      text: 'text-cyan-700 dark:text-cyan-300', 
      badgeBg: 'bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 border-cyan-500/30',
      dotColor: 'bg-cyan-500'
    },
    { 
      bg: 'bg-indigo-500/10 dark:bg-indigo-500/15', 
      border: 'border-indigo-500/30 dark:border-indigo-500/40', 
      text: 'text-indigo-700 dark:text-indigo-300', 
      badgeBg: 'bg-indigo-500/20 text-indigo-800 dark:text-indigo-200 border-indigo-500/30',
      dotColor: 'bg-indigo-500'
    },
    { 
      bg: 'bg-rose-500/10 dark:bg-rose-500/15', 
      border: 'border-rose-500/30 dark:border-rose-500/40', 
      text: 'text-rose-700 dark:text-rose-300', 
      badgeBg: 'bg-rose-500/20 text-rose-800 dark:text-rose-200 border-rose-500/30',
      dotColor: 'bg-rose-500'
    },
    { 
      bg: 'bg-violet-500/10 dark:bg-violet-500/15', 
      border: 'border-violet-500/30 dark:border-violet-500/40', 
      text: 'text-violet-700 dark:text-violet-300', 
      badgeBg: 'bg-violet-500/20 text-violet-800 dark:text-violet-200 border-violet-500/30',
      dotColor: 'bg-violet-500'
    },
  ];
  
  const index = Math.abs(hash) % themes.length;
  return themes[index];
};
