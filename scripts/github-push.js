import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { cwd } from 'process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

console.log('[v0] Script directory:', __dirname);
console.log('[v0] Project root:', projectRoot);
console.log('[v0] Current working directory:', cwd());

try {
  // Change to project directory
  process.chdir(projectRoot);
  console.log('[v0] Changed to:', process.cwd());
  
  // Verify we're in a git repo
  try {
    execSync('git rev-parse --git-dir', { stdio: 'pipe', encoding: 'utf-8' });
    console.log('[v0] Git repository found');
  } catch (e) {
    console.error('[v0] Not in a git repository at:', process.cwd());
    process.exit(1);
  }
  
  // Set git config
  try {
    execSync('git config user.name', { stdio: 'pipe', encoding: 'utf-8' });
    console.log('[v0] Git user already configured');
  } catch {
    console.log('[v0] Setting git user configuration...');
    execSync('git config user.name "v0[bot]"');
    execSync('git config user.email "v0[bot]@users.noreply.github.com"');
  }
  
  // Check status
  const status = execSync('git status --short', { encoding: 'utf-8' });
  console.log('[v0] Git status:\n' + (status || '(no changes)'));
  
  if (status.trim()) {
    // Stage changes
    console.log('[v0] Staging all changes...');
    execSync('git add -A', { encoding: 'utf-8' });
    
    // Create commit with proper message
    const message = 'SEO Optimization: Enhanced metadata, structured data, and component refactoring';
    const body = 'Changes:\n- Added comprehensive metadata to all pages\n- Implemented JSON-LD structured data\n- Added OpenGraph and Twitter Card tags\n- Enhanced security headers and caching\n- Refactored Server/Client components\n- Added SEO documentation';
    
    console.log('[v0] Creating commit...');
    execSync(`git commit -m "${message}" -m "${body}"`, { encoding: 'utf-8' });
    console.log('[v0] Commit created successfully');
    
    // Get branch info
    const branch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
    console.log(`[v0] Current branch: ${branch}`);
    
    // Push to GitHub
    console.log(`[v0] Pushing to origin/${branch}...`);
    execSync(`git push origin ${branch}`, { encoding: 'utf-8' });
    console.log('[v0] Successfully pushed to GitHub!');
  } else {
    console.log('[v0] No changes to commit');
  }
  
} catch (error) {
  console.error('[v0] Error:', error.message);
  console.error(error.stdout?.toString() || '');
  console.error(error.stderr?.toString() || '');
  process.exit(1);
}
