const fs = require('fs');
const filepath = "src/components/features/SubjectGraph.tsx";

let content = fs.readFileSync(filepath, 'utf8');

if (!content.includes('const [isDropdownOpen, setIsDropdownOpen] = useState(false);')) {
    content = content.replace("const [searchText, setSearchText] = useState('');", "const [searchText, setSearchText] = useState('');\n  const [isDropdownOpen, setIsDropdownOpen] = useState(false);");
}

const inputRegex = /<div className="absolute top-4 left-4 z-10 w-64 max-w-\[calc\(100vw-32px\)\] bg-surface-container\/90 \nbackdrop-blur-sm border border-outline-variant rounded-full flex items-center px-4 py-2 shadow-lg">[\s\S]*?<\/datalist>\s*<\/div>/;

// Also catch variations of the line wrapping
const inputRegex2 = /<div className="absolute top-4 left-4 z-10 w-64 max-w-\[calc\(100vw-32px\)\] bg-surface-container\/90.*?>[\s\S]*?<\/datalist>\s*<\/div>/;

const newSearchCode = `<div className="absolute top-4 left-4 z-20 w-64 max-w-[calc(100vw-32px)]">
          <div className="bg-surface-container/90 backdrop-blur-sm border border-outline-variant rounded-full flex items-center px-4 py-2 shadow-lg">
            <Search className="w-4 h-4 text-on-surface-variant shrink-0" />
            <input 
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
              placeholder="Buscar materia..."
              className="bg-transparent border-none outline-none w-full ml-2 font-mono text-[11px] text-primary"
            />
          </div>
          
          {isDropdownOpen && searchText.trim() !== '' && (
            <ul className="absolute top-full left-0 mt-2 w-full max-h-60 overflow-y-auto bg-surface-container border border-outline-variant rounded-xl shadow-xl flex flex-col py-1 z-30 hide-scrollbar">
              {originalData?.materias
                ?.filter((m: any) => m.nombre.toLowerCase().includes(searchText.toLowerCase()))
                .map((m: any) => (
                  <li 
                    key={m.id}
                    onClick={() => {
                      setSearchText(m.nombre);
                      setSearchQuery(m.id.toString());
                      setIsDropdownOpen(false);
                    }}
                    className="px-4 py-3 font-mono text-[11px] text-on-surface hover:bg-surface-variant cursor-pointer truncate border-b border-outline-variant/30 last:border-0"
                  >
                    {m.nombre}
                  </li>
                ))}
                
              {originalData?.materias?.filter((m: any) => m.nombre.toLowerCase().includes(searchText.toLowerCase())).length === 0 && (
                <li className="px-4 py-3 font-mono text-[11px] text-on-surface-variant text-center">
                  Sin resultados
                </li>
              )}
            </ul>
          )}
        </div>`;

let found = false;
if (content.match(inputRegex)) {
    content = content.replace(inputRegex, newSearchCode);
    found = true;
} else if (content.match(inputRegex2)) {
    content = content.replace(inputRegex2, newSearchCode);
    found = true;
}

if (!found) {
    console.log("Could not find input wrapper to replace");
} else {
    fs.writeFileSync(filepath, content, 'utf8');
    console.log("Updated search input");
}
