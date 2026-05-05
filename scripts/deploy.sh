#!/bin/bash

# =============================================================================
# HookMine Website V2.0 — One-Click Deploy Script
# Vercel + Cloudflare Deployment (2026 Best Practices)
# =============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="hookmine-website"
DOMAIN="hookmine.ai"

# Functions
print_header() {
    echo ""
    echo -e "${BLUE}╔══════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${BLUE}║${NC}           ${GREEN}HookMine Website V2.0 Deployer${NC}                        ${BLUE}║${NC}"
    echo -e "${BLUE}║${NC}           ${YELLOW}Vercel + Cloudflare Edition (2026)${NC}                    ${BLUE}║${NC}"
    echo -e "${BLUE}╚══════════════════════════════════════════════════════════════════╝${NC}"
    echo ""
}

print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_info() {
    echo -e "${CYAN}[ℹ]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    print_step "Checking prerequisites..."

    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 20+ first."
        echo -e "${YELLOW}  → https://nodejs.org/en/download/${NC}"
        exit 1
    fi

    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 20 ]; then
        print_error "Node.js version $NODE_VERSION detected. Version 20+ required."
        exit 1
    fi
    print_success "Node.js $(node -v) ✓"

    # Check npm/pnpm/yarn
    if command -v pnpm &> /dev/null; then
        PKG_MANAGER="pnpm"
        print_success "Package manager: pnpm ✓"
    elif command -v yarn &> /dev/null; then
        PKG_MANAGER="yarn"
        print_success "Package manager: yarn ✓"
    elif command -v npm &> /dev/null; then
        PKG_MANAGER="npm"
        print_success "Package manager: npm ✓"
    else
        print_error "No package manager found. Please install npm, yarn, or pnpm."
        exit 1
    fi

    # Check Vercel CLI
    if ! command -v vercel &> /dev/null; then
        print_warning "Vercel CLI not found. Installing..."
        if [ "$PKG_MANAGER" = "pnpm" ]; then
            pnpm add -g vercel
        elif [ "$PKG_MANAGER" = "yarn" ]; then
            yarn global add vercel
        else
            npm install -g vercel
        fi
        print_success "Vercel CLI installed ✓"
    else
        VERCEL_VER=$(vercel --version 2>/dev/null | head -1 || echo "unknown")
        print_success "Vercel CLI $VERCEL_VER ✓"
    fi

    # Check Git
    if ! command -v git &> /dev/null; then
        print_error "Git is not installed. Please install Git first."
        exit 1
    fi
    print_success "Git ✓"

    export PKG_MANAGER
}

# Install dependencies
install_deps() {
    print_step "Installing dependencies..."

    if [ "$PKG_MANAGER" = "pnpm" ]; then
        pnpm install
    elif [ "$PKG_MANAGER" = "yarn" ]; then
        yarn install
    else
        npm install
    fi

    print_success "Dependencies installed ✓"
}

# Build project
build_project() {
    print_step "Building project..."

    if [ "$PKG_MANAGER" = "pnpm" ]; then
        pnpm build
    elif [ "$PKG_MANAGER" = "yarn" ]; then
        yarn build
    else
        npm run build
    fi

    if [ ! -d "dist" ]; then
        print_error "Build failed. 'dist' directory not found."
        exit 1
    fi

    print_success "Build completed ✓"
    print_info "Output directory: dist/"
}

# Deploy to Vercel
deploy_vercel() {
    print_step "Deploying to Vercel..."

    echo ""
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${YELLOW}  Note: If this is your first deploy, Vercel CLI will open a${NC}"
    echo -e "${YELLOW}  browser for authentication. Please complete the login.${NC}"
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""

    # Check if already linked
    if [ -d ".vercel" ]; then
        print_warning "Project already linked to Vercel."
        read -p "  Re-link project? (y/N): " relink
        if [[ $relink =~ ^[Yy]$ ]]; then
            rm -rf .vercel
            vercel link --yes
        fi
    else
        echo -e "${BLUE}  Linking project to Vercel...${NC}"
        vercel link --yes
    fi

    # Deploy
    echo ""
    echo -e "${BLUE}  Deploying to production...${NC}"
    vercel --prod

    print_success "Deployed to Vercel ✓"
}

# Get Vercel deployment URL
get_vercel_url() {
    print_step "Getting Vercel deployment info..."

    if [ -f ".vercel/project.json" ]; then
        VERCEL_URL=$(vercel ls 2>/dev/null | grep -o 'https://[^[:space:]]*' | head -1)
        if [ -n "$VERCEL_URL" ]; then
            echo -e "${GREEN}  Vercel URL: $VERCEL_URL${NC}"
        fi
    fi
}

# Cloudflare DNS setup guide
cloudflare_guide() {
    echo ""
    echo -e "${BLUE}╔══════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${BLUE}║${NC}         ${YELLOW}Cloudflare DNS Configuration Guide (2026)${NC}                 ${BLUE}║${NC}"
    echo -e "${BLUE}╚══════════════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${GREEN}  Your domain: ${YELLOW}$DOMAIN${NC}"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 1: Add Domain to Vercel${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  1. Go to ${CYAN}https://vercel.com/dashboard${NC}"
    echo -e "  2. Select your HookMine project"
    echo -e "  3. Click ${YELLOW}Settings → Domains${NC}"
    echo -e "  4. Click ${YELLOW}Add Domain${NC}"
    echo -e "  5. Enter: ${GREEN}$DOMAIN${NC}"
    echo -e "  6. ${YELLOW}UNCHECK${NC} 'Redirect to www' (apex as canonical is cleaner)"
    echo -e "  7. Click ${YELLOW}Save${NC}"
    echo -e "  8. Status will show ${RED}Invalid Configuration${NC} — this is expected"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 2: Get DNS Records from Vercel${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  1. In Vercel, click ${YELLOW}Edit${NC} next to your domain"
    echo -e "  2. Select ${YELLOW}Manual setup${NC}"
    echo -e "  3. Vercel will show a unique CNAME record:"
    echo -e "     ${CYAN}Type: CNAME${NC}"
    echo -e "     ${CYAN}Name: @${NC}"
    echo -e "     ${CYAN}Value: <project-hash>.vercel-dns-xxx.com${NC}"
    echo -e "  4. ${YELLOW}Copy this value${NC} — you'll need it for Cloudflare"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 3: Configure Cloudflare DNS${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  1. Go to ${CYAN}https://dash.cloudflare.com${NC}"
    echo -e "  2. Select ${GREEN}$DOMAIN${NC}"
    echo -e "  3. Navigate to ${YELLOW}DNS → Records${NC}"
    echo -e "  4. Add these records:"
    echo ""
    echo -e "  ${YELLOW}┌─────────┬──────────┬──────────────────────────────┬─────────────┐${NC}"
    echo -e "  ${YELLOW}│${NC} ${CYAN}Type${NC}    ${YELLOW}│${NC} ${CYAN}Name${NC}     ${YELLOW}│${NC} ${CYAN}Target${NC}                       ${YELLOW}│${NC} ${CYAN}Proxy${NC}       ${YELLOW}│${NC}"
    echo -e "  ${YELLOW}├─────────┼──────────┼──────────────────────────────┼─────────────┤${NC}"
    echo -e "  ${YELLOW}│${NC} CNAME   ${YELLOW}│${NC} @        ${YELLOW}│${NC} <Vercel-provided CNAME>      ${YELLOW}│${NC} ${RED}DNS Only${NC}    ${YELLOW}│${NC}"
    echo -e "  ${YELLOW}│${NC} CNAME   ${YELLOW}│${NC} www      ${YELLOW}│${NC} cname.vercel-dns.com         ${YELLOW}│${NC} ${RED}DNS Only${NC}    ${YELLOW}│${NC}"
    echo -e "  ${YELLOW}└─────────┴──────────┴──────────────────────────────┴─────────────┘${NC}"
    echo ""
    echo -e "  ${RED}⚠ CRITICAL: Set Proxy Status to 'DNS Only' (gray cloud)${NC}"
    echo -e "  ${RED}  during initial SSL provisioning. Vercel cannot issue${NC}"
    echo -e "  ${RED}  SSL certificates if Cloudflare proxy is enabled.${NC}"
    echo ""
    echo -e "  ${GREEN}✓ Cloudflare handles CNAME flattening on apex automatically${NC}"
    echo -e "  ${GREEN}  (no special config needed for root domain CNAME)${NC}"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 4: Wait for SSL Provisioning${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  1. Vercel auto-detects DNS propagation in ${YELLOW}2-10 minutes${NC}"
    echo -e "  2. Once green check appears, SSL certificate is issued"
    echo -e "  3. ${GREEN}Test: https://$DOMAIN${NC}"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 5: (Optional) Re-enable Cloudflare Proxy${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  After SSL is confirmed working:"
    echo -e "  1. In Cloudflare, change Proxy Status to ${YELLOW}Proxied (orange cloud)${NC}"
    echo -e "  2. This enables Cloudflare CDN, DDoS protection, and analytics"
    echo -e "  3. Go to ${YELLOW}SSL/TLS → Overview${NC}"
    echo -e "  4. Set encryption mode to: ${GREEN}Full (strict)${NC}"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 6: SSL/TLS Edge Certificates${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  1. Go to ${YELLOW}SSL/TLS → Edge Certificates${NC}"
    echo -e "  2. Enable:"
    echo -e "     ${GREEN}✓ Always Use HTTPS${NC}"
    echo -e "     ${GREEN}✓ Automatic HTTPS Rewrites${NC}"
    echo -e "     ${GREEN}✓ Opportunistic Encryption${NC}"
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  STEP 7: Page Rules (Recommended)${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  Add these rules for optimal caching:"
    echo ""
    echo -e "  ${CYAN}Rule 1: Cache Static Assets${NC}"
    echo -e "    URL: *$DOMAIN/_next/static/*"
    echo -e "    Settings:"
    echo -e "      - Cache Level: Cache Everything"
    echo -e "      - Edge Cache TTL: 1 month"
    echo ""
    echo -e "  ${CYAN}Rule 2: Force HTTPS${NC}"
    echo -e "    URL: http://*$DOMAIN/*"
    echo -e "    Settings:"
    echo -e "      - Always Use HTTPS: ON"
    echo ""
    echo -e "${GREEN}✅ Done! Your HookMine website will be live at https://$DOMAIN${NC}"
    echo ""
}

# Main execution
main() {
    print_header

    check_prerequisites
    install_deps
    build_project
    deploy_vercel
    get_vercel_url
    cloudflare_guide

    echo -e "${GREEN}╔══════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║${NC}              ${GREEN}🎉 Deployment Complete! 🎉${NC}                           ${GREEN}║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Next Steps:${NC}"
    echo -e "  1. Configure Cloudflare DNS (see guide above)"
    echo -e "  2. Add $DOMAIN to Vercel project settings"
    echo -e "  3. Set up analytics (optional)"
    echo -e "  4. Configure waitlist API endpoint (V2.1)"
    echo ""
    echo -e "${BLUE}Useful Links:${NC}"
    echo -e "  • Vercel Dashboard:     ${CYAN}https://vercel.com/dashboard${NC}"
    echo -e "  • Cloudflare Dashboard: ${CYAN}https://dash.cloudflare.com${NC}"
    echo -e "  • DNS Checker:          ${CYAN}https://dnschecker.org${NC}"
    echo ""
}

# Handle arguments
case "${1:-}" in
    --help|-h)
        echo "HookMine Website Deploy Script"
        echo ""
        echo "Usage: ./deploy.sh [option]"
        echo ""
        echo "Options:"
        echo "  (none)     Full deploy: install, build, deploy"
        echo "  --build    Build only (no deploy)"
        echo "  --deploy   Deploy only (skip install & build)"
        echo "  --guide    Show Cloudflare DNS guide only"
        echo "  --help     Show this help message"
        echo ""
        exit 0
        ;;
    --build)
        check_prerequisites
        install_deps
        build_project
        exit 0
        ;;
    --deploy)
        deploy_vercel
        cloudflare_guide
        exit 0
        ;;
    --guide)
        cloudflare_guide
        exit 0
        ;;
    *)
        main
        ;;
esac
