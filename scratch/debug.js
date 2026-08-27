import { execSync } from 'child_process';
try {
  const result = execSync('npx wrangler d1 execute horarios-frc-db --local --command="SELECT * FROM comisiones LIMIT 1;" --json');
  console.log(result.toString());
} catch (e) {
  console.log(e.stdout.toString());
  console.log(e.stderr.toString());
}
