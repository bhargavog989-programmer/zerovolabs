import { execSync } from 'child_process';

console.log('📦 Staging all changes...');
try {
  execSync('git add -A', { cwd: '/vercel/share/v0-project', stdio: 'inherit' });
} catch (error) {
  console.error('Error staging changes:', error.message);
  process.exit(1);
}

console.log('\n✍️  Committing changes...');
try {
  execSync(
    `git commit -m "chore: SEO optimization - enhanced metadata, structured data, and security headers

- Add comprehensive metadata to all pages (titles, descriptions, keywords)
- Implement OpenGraph and Twitter Card tags for social sharing
- Add Organization and LocalBusiness schema markup
- Configure security headers and caching policies
- Refactor pages to separate server and client components
- Add SEO documentation and optimization guide
- Improve canonical URLs and robot indexing rules"`,
    { cwd: '/vercel/share/v0-project', stdio: 'inherit' }
  );
} catch (error) {
  console.error('Error committing changes:', error.message);
  process.exit(1);
}

console.log('\n🚀 Pushing to GitHub...');
try {
  execSync('git push origin HEAD', { cwd: '/vercel/share/v0-project', stdio: 'inherit' });
  console.log('\n✅ Changes pushed successfully!');
} catch (error) {
  console.error('Error pushing changes:', error.message);
  process.exit(1);
}
