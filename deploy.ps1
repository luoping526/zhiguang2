# P.A.N.D.A. Official Website - Deployment Script
# PowerShell script for Windows deployment

param(
    [switch]$Dev,
    [switch]$Build,
    [switch]$Docker,
    [switch]$Vercel,
    [switch]$All
)

$ErrorActionPreference = "Stop"

function Write-Step($message) {
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host $message -ForegroundColor White
    Write-Host "========================================`n" -ForegroundColor Cyan
}

function Test-NodeInstalled {
    try {
        $nodeVersion = node --version
        Write-Host "✓ Node.js version: $nodeVersion" -ForegroundColor Green
        return $true
    } catch {
        Write-Host "✗ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
        return $false
    }
}

function Install-Dependencies {
    Write-Step "Installing Dependencies..."
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
    } else {
        throw "Failed to install dependencies"
    }
}

function Start-Development {
    Write-Step "Starting Development Server..."
    Write-Host "Running: npm run dev" -ForegroundColor Yellow
    Write-Host "Server will start at http://localhost:3000" -ForegroundColor Cyan
    npm run dev
}

function Build-Production {
    Write-Step "Building for Production..."
    npm run clean
    Install-Dependencies
    npm run build
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Build completed successfully" -ForegroundColor Green
        Write-Host "Output directory: .next/" -ForegroundColor Cyan
    } else {
        throw "Build failed"
    }
}

function Start-Production {
    Write-Step "Starting Production Server..."
    Write-Host "Running: npm run start" -ForegroundColor Yellow
    Write-Host "Server will start at http://localhost:3000" -ForegroundColor Cyan
    npm run start
}

function Deploy-Docker {
    Write-Step "Deploying with Docker..."
    
    $dockerAvailable = docker --version 2>$null
    if (-not $dockerAvailable) {
        Write-Host "✗ Docker is not installed. Please install Docker first." -ForegroundColor Red
        return
    }

    Write-Host "Building Docker image..." -ForegroundColor Yellow
    docker build -t panda-website .
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Docker image built successfully" -ForegroundColor Green
        Write-Host "`nTo run the container:" -ForegroundColor Cyan
        Write-Host "  docker run -p 3000:3000 panda-website" -ForegroundColor White
        Write-Host "`nOr use docker-compose:" -ForegroundColor Cyan
        Write-Host "  docker-compose up -d" -ForegroundColor White
    }
}

function Deploy-Vercel {
    Write-Step "Deploying to Vercel..."
    
    $vercelAvailable = vercel --version 2>$null
    if (-not $vercelAvailable) {
        Write-Host "Installing Vercel CLI..." -ForegroundColor Yellow
        npm install -g vercel
    }
    
    Write-Host "Running: vercel --prod" -ForegroundColor Yellow
    vercel --prod
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Deployed to Vercel successfully" -ForegroundColor Green
    }
}

# Main execution
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "P.A.N.D.A. Website Deployment Script" -ForegroundColor White
Write-Host "========================================`n" -ForegroundColor Cyan

# Check Node.js
if (-not (Test-NodeInstalled)) {
    exit 1
}

# Parse arguments
if ($All) {
    Write-Host "Running full deployment (install, build, start)..." -ForegroundColor Yellow
    Build-Production
    Start-Production
}
elseif ($Dev) {
    Install-Dependencies
    Start-Development
}
elseif ($Build) {
    Build-Production
}
elseif ($Docker) {
    Deploy-Docker
}
elseif ($Vercel) {
    Deploy-Vercel
}
else {
    Write-Host "`nUsage: .\deploy.ps1 [-Dev] [-Build] [-Docker] [-Vercel] [-All]`n" -ForegroundColor Yellow
    Write-Host "Options:" -ForegroundColor White
    Write-Host "  -Dev       Start development server" -ForegroundColor Cyan
    Write-Host "  -Build     Build for production" -ForegroundColor Cyan
    Write-Host "  -Docker    Build Docker image" -ForegroundColor Cyan
    Write-Host "  -Vercel    Deploy to Vercel" -ForegroundColor Cyan
    Write-Host "  -All       Full deployment (build + start)" -ForegroundColor Cyan
    Write-Host "`nExamples:" -ForegroundColor White
    Write-Host "  .\deploy.ps1 -Dev" -ForegroundColor Cyan
    Write-Host "  .\deploy.ps1 -Build" -ForegroundColor Cyan
    Write-Host "  .\deploy.ps1 -All" -ForegroundColor Cyan
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Deployment script completed" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan
