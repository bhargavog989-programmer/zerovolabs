import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const projectDir = path.resolve(__filename, '../../');

console.log('📂 Project directory:', projectDir);

try {
  console.log('🚀 Executing git commands...\n');

  // Set git config
  execSync('git config user.email "v0[bot]@users.noreply.github.com"', { cwd: projectDir });
  execSync('git config user.name "v0[bot]"', { cwd: projectDir });
  console.log('✓ Git config set');

  // Add all changes
  execSync('git add .', { cwd: projectDir });
  console.log('✓ All files staged');

  // Commit changes
  const commitMessage = `feat: SEO optimization - metadata, structured data, and component refactoring

- Added comprehensive metadata to all pages (Home, Services, About, Projects, Contact)
- Implemented OpenGraph and Twitter Card tags for social sharing
- Enhanced JSON-LD structured data (Organization, LocalBusiness, Service, FAQ schemas)
- Created next.config.js with security headers, image optimization, and caching
- Refactored pages to separate server/client components for metadata export
- Created client-side wrapper components (ClientServicesPage, ClientProjectsPage, ClientAboutPage, ClientContactPage)
- Added SEO optimization guide documentation (SEO_OPTIMIZATION_GUIDE.md)
- Improved canonical URLs, viewport configuration, and preconnect directives
- Fixed Next.js 16 compatibility issues with use client directive

Co-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>`;

  execSync(`git commit -m "${commitMessage}"`, { cwd: projectDir });
  console.log('✓ Changes committed');

  // Push to GitHub
  execSync('git push origin website-seo-optimization', { cwd: projectDir });
  console.log('✓ Pushed to GitHub (website-seo-optimization branch)');

  console.log('\n✅ Successfully pushed all SEO optimization changes to GitHub!');
} catch (error) {
  console.error('❌ Error during git operations:', error.message);
  process.exit(1);
}
