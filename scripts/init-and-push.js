import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

console.log('📂 Project root:', projectRoot);

try {
  // Change to project directory
  process.chdir(projectRoot);
  console.log('✅ Changed to project directory');

  // Check if .git exists, if not initialize
  try {
    execSync('git rev-parse --git-dir', { stdio: 'pipe' });
    console.log('✅ Git repository already exists');
  } catch {
    console.log('📦 Initializing git repository...');
    execSync('git init', { stdio: 'inherit' });
    execSync('git remote add origin https://github.com/FluxTEKQ-01/zerovolabs.git', { stdio: 'inherit' });
    console.log('✅ Git repository initialized');
  }

  // Fetch the latest changes
  console.log('🔄 Fetching from remote...');
  execSync('git fetch origin website-seo-optimization', { stdio: 'inherit' });

  // Reset to remote branch
  console.log('📥 Resetting to remote branch...');
  execSync('git reset --hard origin/website-seo-optimization', { stdio: 'inherit' });

  // Stage all changes
  console.log('📦 Staging all changes...');
  execSync('git add .', { stdio: 'inherit' });

  // Check if there are changes to commit
  const status = execSync('git status --porcelain', { encoding: 'utf-8' });
  
  if (status.trim()) {
    console.log('💾 Committing changes...');
    execSync('git commit -m "chore: SEO optimization - enhanced metadata, structured data, and server/client component refactoring\n\n- Added comprehensive metadata to all pages\n- Implemented OpenGraph and Twitter Card tags\n- Enhanced JSON-LD structured data\n- Created next.config.js with security headers and image optimization\n- Refactored pages to use Server Components with metadata exports\n- Added client component wrappers for interactive logic\n- Created SEO optimization documentation"', { stdio: 'inherit' });

    console.log('🚀 Pushing to GitHub...');
    execSync('git push origin website-seo-optimization', { stdio: 'inherit' });
    console.log('✅ Successfully pushed to GitHub!');
  } else {
    console.log('ℹ️ No changes to commit');
  }
} catch (error) {
  console.error('❌ Error during git operations:', error.message);
  process.exit(1);
}
