const { execSync } = require('child_process');
const fs = require('fs');
const out = execSync('npx wrangler d1 execute horarios-frc-db --local --command="SELECT id, nombre, nivel FROM materias" --json');
fs.writeFileSync('scratch/materias.json', out);
