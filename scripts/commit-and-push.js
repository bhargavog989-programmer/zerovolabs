import { execSync } from 'child_process';
import path from 'path';

const projectDir = '/vercel/share/v0-project';

try {
  console.log('📂 Working directory:', projectDir);
  
  // Change to project directory and execute git commands
  const commands = [
    `cd ${projectDir}`,
    'git config user.email "v0[bot]@users.noreply.github.com"',
    'git config user.name "v0[bot]"',
    'git add .',
    'git commit -m "feat: SEO optimization - metadata, structured data, and component refactoring\n\n- Added comprehensive metadata to all pages\n- Implemented OpenGraph and Twitter Card tags\n- Enhanced JSON-LD structured data (Organization, LocalBusiness, Service, FAQ)\n- Created next.config.js with security headers and image optimization\n- Refactored pages to separate server/client components for metadata export\n- Created client-side wrapper components for Services, Projects, About, and Contact pages\n- Added SEO optimization guide documentation\n- Improved canonical URLs, viewport configuration, and preconnect directives\n\nCo-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>"',
    'git push origin website-seo-optimization'
  ];
  
  const fullCommand = commands.join(' && ');
  
  console.log('🚀 Executing git commands...');
  const output = execSync(fullCommand, { 
    encoding: 'utf-8',
    stdio: 'pipe'
  });
  
  console.log('✅ Git operations completed successfully!');
  console.log('\n📝 Output:\n', output);
  console.log('\n✨ Changes pushed to website-seo-optimization branch');
  
} catch (error) {
  console.error('❌ Error during git operations:', error.message);
  if (error.stderr) console.error('stderr:', error.stderr);
  if (error.stdout) console.error('stdout:', error.stdout);
  process.exit(1);
}
