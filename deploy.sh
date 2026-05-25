#!/bin/bash

# P.A.N.D.A. Official Website - Deployment Script
# Bash script for Linux/Mac deployment

set -e

# Colors
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

function write_step() {
    echo -e "\n${CYAN}========================================${NC}"
    echo -e "${CYAN}$1${NC}"
    echo -e "${CYAN}========================================${NC}\n"
}

function test_node() {
    if command -v node &> /dev/null; then
        local node_version=$(node --version)
        echo -e "${GREEN}✓${NC} Node.js version: $node_version"
        return 0
    else
        echo -e "${RED}✗${NC} Node.js is not installed. Please install Node.js 18+ first."
        return 1
    fi
}

function install_deps() {
    write_step "Installing Dependencies..."
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} Dependencies installed successfully"
    else
        echo -e "${RED}✗${NC} Failed to install dependencies"
        exit 1
    fi
}

function start_dev() {
    write_step "Starting Development Server..."
    echo -e "${YELLOW}Running: npm run dev${NC}"
    echo -e "${CYAN}Server will start at http://localhost:3000${NC}"
    npm run dev
}

function build_prod() {
    write_step "Building for Production..."
    npm run clean
    install_deps
    npm run build
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} Build completed successfully"
        echo -e "${CYAN}Output directory: .next/${NC}"
    else
        echo -e "${RED}✗${NC} Build failed"
        exit 1
    fi
}

function start_prod() {
    write_step "Starting Production Server..."
    echo -e "${YELLOW}Running: npm run start${NC}"
    echo -e "${CYAN}Server will start at http://localhost:3000${NC}"
    npm run start
}

function deploy_docker() {
    write_step "Deploying with Docker..."
    
    if command -v docker &> /dev/null; then
        echo -e "${YELLOW}Building Docker image...${NC}"
        docker build -t panda-website .
        
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓${NC} Docker image built successfully"
            echo ""
            echo -e "${CYAN}To run the container:${NC}"
            echo -e "  ${WHITE}docker run -p 3000:3000 panda-website${NC}"
            echo ""
            echo -e "${CYAN}Or use docker-compose:${NC}"
            echo -e "  ${WHITE}docker-compose up -d${NC}"
        fi
    else
        echo -e "${RED}✗${NC} Docker is not installed. Please install Docker first."
    fi
}

function deploy_vercel() {
    write_step "Deploying to Vercel..."
    
    if command -v vercel &> /dev/null; then
        echo -e "${YELLOW}Running: vercel --prod${NC}"
        vercel --prod
    else
        echo -e "${YELLOW}Installing Vercel CLI...${NC}"
        npm install -g vercel
        echo -e "${YELLOW}Running: vercel --prod${NC}"
        vercel --prod
    fi
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} Deployed to Vercel successfully"
    fi
}

# Main execution
echo -e "\n${CYAN}========================================${NC}"
echo -e "${CYAN}P.A.N.D.A. Website Deployment Script${NC}"
echo -e "${CYAN}========================================${NC}\n"

# Check Node.js
if ! test_node; then
    exit 1
fi

# Parse arguments
case "$1" in
    --dev|-d)
        install_deps
        start_dev
        ;;
    --build|-b)
        build_prod
        ;;
    --start|-s)
        start_prod
        ;;
    --docker|-docker)
        deploy_docker
        ;;
    --vercel|-v)
        deploy_vercel
        ;;
    --all|-a)
        echo -e "${YELLOW}Running full deployment (install, build, start)...${NC}"
        build_prod
        start_prod
        ;;
    *)
        echo ""
        echo -e "${YELLOW}Usage: ./deploy.sh [OPTIONS]${NC}"
        echo ""
        echo -e "${WHITE}Options:${NC}"
        echo -e "  ${CYAN}--dev, -d${NC}       Start development server"
        echo -e "  ${CYAN}--build, -b${NC}      Build for production"
        echo -e "  ${CYAN}--start, -s${NC}      Start production server"
        echo -e "  ${CYAN}--docker${NC}         Build Docker image"
        echo -e "  ${CYAN}--vercel, -v${NC}     Deploy to Vercel"
        echo -e "  ${CYAN}--all, -a${NC}        Full deployment (build + start)"
        echo ""
        echo -e "${WHITE}Examples:${NC}"
        echo -e "  ${CYAN}./deploy.sh --dev${NC}"
        echo -e "  ${CYAN}./deploy.sh --build${NC}"
        echo -e "  ${CYAN}./deploy.sh --all${NC}"
        echo ""
        ;;
esac

echo -e "\n${CYAN}========================================${NC}"
echo -e "${GREEN}Deployment script completed${NC}"
echo -e "${CYAN}========================================${NC}\n"
