export const getSubjectColor = (subjectName: string): string => {
  // Simple hash function
  let hash = 0;
  for (let i = 0; i < subjectName.length; i++) {
    hash = subjectName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Define a curated list of dark/subtle colors that look good in dark mode
  const colors = [
    '#1a2e25', // Dark subtle green
    '#1c2633', // Dark subtle blue
    '#2e1f2b', // Dark subtle purple
    '#33211c', // Dark subtle orange/brown
    '#312e1b', // Dark subtle yellow
    '#1d2c33', // Dark subtle teal
    '#261a29', // Dark subtle indigo
    '#2e1a1e', // Dark subtle red/pink
  ];
  
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

export const getSubjectBorderColor = (subjectName: string): string => {
  // Lighter border for contrast
  let hash = 0;
  for (let i = 0; i < subjectName.length; i++) {
    hash = subjectName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const colors = [
    '#2a473a',
    '#29384a',
    '#4a3245',
    '#4d3129',
    '#4a4528',
    '#2b414d',
    '#3a283f',
    '#4a2a30',
  ];
  
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};
