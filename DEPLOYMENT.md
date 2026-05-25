# P.A.N.D.A. Website Deployment Guide

## Quick Start

### One-Command Deployment

#### Windows (PowerShell)
```powershell
# Development mode
.\deploy.ps1 -Dev

# Production build + start
.\deploy.ps1 -All

# Docker deployment
.\deploy.ps1 -Docker

# Vercel deployment
.\deploy.ps1 -Vercel
```

#### Linux/Mac (Bash)
```bash
# Development mode
./deploy.sh --dev

# Production build + start
./deploy.sh --all

# Docker deployment
./deploy.sh --docker

# Vercel deployment
./deploy.sh --vercel
```

## Manual Deployment

### Prerequisites
- Node.js 18+
- npm 9+
- Git

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Development Mode
```bash
npm run dev
# Server runs at http://localhost:3000
```

### Step 3: Production Build
```bash
npm run build
```

### Step 4: Start Production Server
```bash
npm run start
# Server runs at http://localhost:3000
```

## Deployment Options

### 1. Docker Deployment

#### Build Docker Image
```bash
npm run docker:build
```

#### Run Container
```bash
npm run docker:run
```

#### Using Docker Compose
```bash
# Start services
npm run docker:compose:up

# Stop services
npm run docker:compose:down
```

**Access:** http://localhost:3000

### 2. Vercel Deployment

#### Prerequisites
- Vercel account
- Vercel CLI installed

#### Deploy to Production
```bash
npm run deploy:vercel
```

#### Deploy to Staging
```bash
npm run deploy:vercel:staging
```

### 3. Traditional Server Deployment

#### Build the project
```bash
npm run build
```

#### Copy to server
```bash
scp -r .next user@server:/var/www/panda-website/
```

#### Start with PM2
```bash
pm2 start npm --name "panda-website" -- start
pm2 save
pm2 startup
```

### 4. GitHub Actions (CI/CD)

Push to main branch automatically triggers:
1. Linting and type checking
2. Production build
3. Deployment to Vercel
4. Docker image build and push
5. Server deployment via SSH

#### Required Secrets
Add these to your GitHub repository:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `SSH_HOST`
- `SSH_USERNAME`
- `SSH_KEY`

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Key variables:
- `NEXT_PUBLIC_SITE_URL` - Production URL
- `NEXT_PUBLIC_GA_ID` - Google Analytics ID
- SMTP settings for contact form

## Production Checklist

- [ ] Set environment variables
- [ ] Build succeeds: `npm run build`
- [ ] Test locally: `npm run start`
- [ ] Check all pages load correctly
- [ ] Test forms and interactions
- [ ] Verify mobile responsiveness
- [ ] Enable HTTPS (Vercel handles this automatically)
- [ ] Set up monitoring (PM2, Sentry, etc.)
- [ ] Configure CDN caching
- [ ] Set up backup strategy

## Troubleshooting

### Build fails
```bash
# Clear cache and rebuild
npm run rebuild
```

### Port already in use
```bash
# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Docker issues
```bash
# Rebuild without cache
docker build --no-cache -t panda-website .
```

### Vercel deployment issues
```bash
# Clear Vercel cache
vercel rm --yes
vercel --prod
```

## Support

For deployment issues, please check:
1. Node.js version (18+ required)
2. npm version (9+ required)
3. Git repository access
4. Environment variables configuration

## Quick Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript check |
| `npm run docker:build` | Build Docker image |
| `npm run deploy:vercel` | Deploy to Vercel |

---

**Last Updated:** 2026-05-24
**Version:** 1.0.0
