#!/bin/bash

# Push changes to GitHub
cd /vercel/share/v0-project

echo "📦 Staging changes..."
git add -A

echo "✍️  Committing changes..."
git commit -m "chore: SEO optimization - enhanced metadata, structured data, and security headers

- Add comprehensive metadata to all pages (titles, descriptions, keywords)
- Implement OpenGraph and Twitter Card tags for social sharing
- Add Organization and LocalBusiness schema markup
- Configure security headers and caching policies
- Refactor pages to separate server and client components
- Add SEO documentation and optimization guide
- Improve canonical URLs and robot indexing rules"

echo "🚀 Pushing to GitHub..."
git push origin HEAD

echo "✅ Changes pushed successfully!"
