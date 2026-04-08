import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

console.log('[v0] Project root:', projectRoot);

try {
  // Change to project root
  process.chdir(projectRoot);
  console.log('[v0] Changed to project root');

  // Check if .git exists
  try {
    execSync('git status', { stdio: 'pipe' });
    console.log('[v0] Git repository already initialized');
  } catch {
    console.log('[v0] Initializing git repository...');
    execSync('git init');
    execSync('git remote add origin https://github.com/FluxTEKQ-01/zerovolabs.git');
    execSync('git fetch origin');
    execSync('git checkout -b v0/quantumfluxtech01-4244-1dc1eae9 origin/v0/quantumfluxtech01-4244-1dc1eae9');
    console.log('[v0] Git repository initialized and checked out correct branch');
  }

  // Configure git user if needed
  try {
    execSync('git config user.name', { stdio: 'pipe' });
  } catch {
    console.log('[v0] Setting git user...');
    execSync('git config user.name "v0[bot]"');
    execSync('git config user.email "v0[bot]@users.noreply.github.com"');
  }

  // Stage all changes
  console.log('[v0] Staging changes...');
  execSync('git add -A');

  // Check if there are changes to commit
  try {
    execSync('git diff --cached --quiet');
    console.log('[v0] No changes to commit');
  } catch {
    // There are changes
    console.log('[v0] Committing changes...');
    execSync('git commit -m "chore: SEO optimization - enhanced metadata, structured data, and component refactoring\n\n- Added comprehensive metadata to all pages (titles, descriptions, keywords)\n- Implemented OpenGraph and Twitter Card tags for social sharing\n- Added JSON-LD structured data (Organization, Services, Breadcrumbs)\n- Configured security headers and caching policies in next.config.js\n- Fixed Server/Client component conflicts by creating client wrappers\n- Created SEO optimization documentation\n\nCo-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>"');
    console.log('[v0] Changes committed');

    // Push to GitHub
    console.log('[v0] Pushing to GitHub...');
    execSync('git push origin v0/quantumfluxtech01-4244-1dc1eae9 -f');
    console.log('[v0] Successfully pushed to GitHub!');
    console.log('[v0] Branch: v0/quantumfluxtech01-4244-1dc1eae9');
    console.log('[v0] Repository: FluxTEKQ-01/zerovolabs');
  }
} catch (error) {
  console.error('[v0] Error:', error.message);
  if (error.stderr) {
    console.error('[v0] stderr:', error.stderr.toString());
  }
  process.exit(1);
}
