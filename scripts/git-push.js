#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectDir = path.join(__dirname, '..');

try {
  console.log('📦 Staging all changes...');
  execSync('git add .', { cwd: projectDir, stdio: 'inherit' });

  console.log('\n✍️  Committing changes...');
  const commitMessage = 'feat: comprehensive SEO optimization - metadata, schema markup, and component refactoring';
  execSync(`git commit -m "${commitMessage}"`, { cwd: projectDir, stdio: 'inherit' });

  console.log('\n🚀 Pushing to GitHub...');
  execSync('git push origin website-seo-optimization', { cwd: projectDir, stdio: 'inherit' });

  console.log('\n✅ Successfully pushed to GitHub!');
  console.log('Branch: website-seo-optimization');
  console.log('\nChanges include:');
  console.log('  • Enhanced metadata on all pages');
  console.log('  • SEO schema markup (Organization, BreadcrumbList, Service)');
  console.log('  • next.config.js optimization');
  console.log('  • Server/Client component refactoring');
  console.log('  • SEO optimization guide documentation');

} catch (error) {
  console.error('\n❌ Error during git operations:');
  console.error(error.message);
  process.exit(1);
}
