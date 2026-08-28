export const getSubjectColors = (subjectName: string): { bg: string, border: string, text: string } => {
  let hash = 0;
  for (let i = 0; i < subjectName.length; i++) {
    hash = subjectName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Original dark/subtle colors that look good as solid blocks
  const themes = [
    { bg: 'bg-[#1a2e25]', border: 'border-[#2a473a]', text: 'text-white' }, // Dark subtle green
    { bg: 'bg-[#1c2633]', border: 'border-[#29384a]', text: 'text-white' }, // Dark subtle blue
    { bg: 'bg-[#2e1f2b]', border: 'border-[#4a3245]', text: 'text-white' }, // Dark subtle purple
    { bg: 'bg-[#33211c]', border: 'border-[#4d3129]', text: 'text-white' }, // Dark subtle orange/brown
    { bg: 'bg-[#312e1b]', border: 'border-[#4a4528]', text: 'text-white' }, // Dark subtle yellow
    { bg: 'bg-[#1d2c33]', border: 'border-[#2b414d]', text: 'text-white' }, // Dark subtle teal
    { bg: 'bg-[#261a29]', border: 'border-[#3a283f]', text: 'text-white' }, // Dark subtle indigo
    { bg: 'bg-[#2e1a1e]', border: 'border-[#4a2a30]', text: 'text-white' }, // Dark subtle red/pink
  ];
  
  const index = Math.abs(hash) % themes.length;
  return themes[index];
};
