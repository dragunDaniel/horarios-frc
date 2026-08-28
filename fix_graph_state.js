const fs = require('fs');
const filepath = "src/components/features/SubjectGraph.tsx";

let content = fs.readFileSync(filepath, 'utf8');

const search = "const [searchQuery, setSearchQuery] = useState('');";
const replace = `const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);`;

content = content.replace(search, replace);

fs.writeFileSync(filepath, content, 'utf8');
console.log("Done");
