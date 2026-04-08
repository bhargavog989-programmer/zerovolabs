import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

try {
  console.log('[v0] Starting git operations...');
  
  // Change to project directory
  process.chdir(projectRoot);
  console.log(`[v0] Working directory: ${process.cwd()}`);
  
  // Configure git user if needed
  try {
    execSync('git config user.name', { encoding: 'utf-8', stdio: 'pipe' });
  } catch {
    console.log('[v0] Configuring git user...');
    execSync('git config user.name "v0[bot]"', { encoding: 'utf-8' });
    execSync('git config user.email "v0[bot]@users.noreply.github.com"', { encoding: 'utf-8' });
  }
  
  // Check git status
  const status = execSync('git status --short', { encoding: 'utf-8' });
  console.log('[v0] Git status:\n' + status);
  
  if (status.trim()) {
    // Stage all changes
    console.log('[v0] Staging changes...');
    execSync('git add -A', { encoding: 'utf-8' });
    
    // Create commit
    const commitMessage = 'SEO Optimization: Enhanced metadata, structured data, and component refactoring\n\n- Added comprehensive metadata to all pages\n- Implemented JSON-LD structured data (Organization, Services, Breadcrumbs)\n- Added OpenGraph and Twitter Card tags\n- Enhanced security headers and caching policies\n- Refactored pages to separate Server/Client components\n- Created client component wrappers for interactive pages\n- Added SEO optimization documentation\n\nCo-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>';
    
    console.log('[v0] Creating commit...');
    execSync(`git commit -m "${commitMessage.replace(/"/g, '\\"')}"`, { encoding: 'utf-8' });
    console.log('[v0] Commit created successfully');
    
    // Get current branch
    const currentBranch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
    console.log(`[v0] Current branch: ${currentBranch}`);
    
    // Push changes
    console.log('[v0] Pushing to GitHub...');
    execSync(`git push origin ${currentBranch}`, { encoding: 'utf-8' });
    console.log('[v0] Successfully pushed to GitHub!');
    console.log(`[v0] Branch: ${currentBranch}`);
  } else {
    console.log('[v0] No changes to commit');
  }
  
} catch (error) {
  console.error('[v0] Error during git operations:', error.message);
  process.exit(1);
}
