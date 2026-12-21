# AGENTS.md - Project Guide for AI Coding Agents

> This file contains essential information about the project structure, technology stack, and development conventions for AI coding agents.

## Project Overview

This is **Yudi Ruan's Personal Academic Homepage** (阮宇迪的个人学术主页), a static portfolio website showcasing research, projects, experience, and awards in AI, Vision-Language Models (VLM), Embodied AI, and RAG systems.

The website is hosted on **GitHub Pages** with automated deployment to an **Aliyun (Alibaba Cloud)** server.

### Key URLs
- Live Site: https://ruanyudi.github.io (or custom domain via Aliyun)
- Repository: GitHub repository with GitHub Pages enabled

## Technology Stack

### Frontend
- **HTML5** - Semantic markup with sections for different content areas
- **CSS3** - Responsive styling with media queries
  - One stylesheet (`css/style.css`) shared by desktop and mobile
  - System font stack (no webfont/CDN dependency)
  - CSS variables for colours and spacing
  - Grid and flexbox layouts
- **JavaScript (Vanilla)** - No frameworks, native browser APIs only
  - Publication filtering by category
  - Opt-in GIF playback (static PNGs by default)
  - `beforeprint` handling so collapsed details are included in PDF export

### Backend/Utilities (Python)
- **Python 3.10+** for utility scripts
- **Playwright** (`>=1.40.0`) - Browser automation for PDF export
- **WeasyPrint** (`>=60.0`) - Alternative HTML-to-PDF conversion
- **PIL (Pillow)** - Image compression utilities
- **socket** - TCP client for deployment signaling

### Deployment & CI/CD
- **GitHub Actions** - Automated deployment workflow
- **GitHub Pages** - Static site hosting
- **Aliyun Server** - Production deployment target

## Project Structure

```
ruanyudi.github.io/
├── index.html                    # Main homepage content
├── main.html                     # Redirect to index.html for old links/bookmarks
├── README.md                     # (Currently empty)
├── requirements.txt              # Python dependencies
│
├── css/
│   └── style.css                 # Single responsive stylesheet (all screen sizes)
│
├── js/
│   └── site.js                   # Publication filters, opt-in GIFs, print details
│
├── src/
│   ├── images/                   # Image assets
│   │   ├── highlights/           # Photo wall images
│   │   ├── profile.jpg           # Profile photo
│   │   ├── cqjtu_logo.webp       # University logos
│   │   ├── cortex_logo.png       # Company logos
│   │   ├── *.gif                 # Project demo GIFs
│   │   └── *.png                 # Project screenshots
│   ├── matrix-wall.web.mp4       # Background video
│   └── ryd_cv.pdf                # CV PDF
│
├── .github/
│   └── workflows/
│       └── aliyun-deploy.yml     # GitHub Actions deployment workflow
│
├── deploy_aliyun.py              # TCP client to trigger remote deployment
├── export_to_pdf.py              # PDF export using Playwright
├── export_to_pdf_weasyprint.py   # PDF export using WeasyPrint
└── jpg_comp.py                   # Image compression utility
```

## Main Content Sections (index.html)

The main page contains the following sections (in order):

1. **Top / About** (`#Top`) - Header, profile photo, short bio and links
2. **ResearchExperience** (`#ResearchExperience`) - Experience list
3. **Research** (`#Research`) - Research interests, publication filters and publications (`#paper`)
4. **Projects** (`#Projects`) - Featured projects, including `#RealtimeAvatar`
5. **Awards** (`#Awards`) - Scholarships/honours and collapsed competition awards
6. **PhotoWall** (`#PhotoWall`) - Static grid of highlight photos

## Key Features

### 1. Minimal academic layout
- Text-first, single-column layout with a 920px maximum width
- No loader page, network detection or adaptive-version switching
- `index.html` is the homepage; `main.html` only redirects old links to it

### 2. Responsive Design
- Breakpoints at **780px** and **640px**
- Desktop: hero photo beside the bio, thumbnail/two-column publication rows
- Mobile: stacked hero and cards, two-column highlight grid, wrapping navigation

### 3. Publications
- Abstracts, keywords and competition awards are in native `<details>` elements
- Animated GIF previews load only after clicking the "Play GIF" button
- `prefers-reduced-motion` is respected for smooth scrolling

### 4. Research Filtering
- JavaScript-based category filtering for papers
- Default filter on load: **First Author** (5 papers); All / Published / Under Review are one click away
- Filter buttons: All, Published, Under Review, First Author
- Count badges are recalculated from the `data-categories` attributes

## Build and Development

### Local Development
No build process required - this is a static website. To test locally:

```bash
# Option 1: Python built-in server
python -m http.server 8000

# Option 2: Node.js http-server (if available)
npx http-server -p 8000
```

Then open http://localhost:8000

### Installing Python Dependencies

```bash
pip install -r requirements.txt
# Additionally for Playwright:
playwright install chromium
```

## Utility Scripts

### 1. Export to PDF

**Primary method (Playwright):**
```bash
python export_to_pdf.py
```
Generates `portfolio.pdf` from `index.html` using headless Chromium.

**Alternative method (WeasyPrint):**
```bash
python export_to_pdf_weasyprint.py
```
Pure Python implementation, no browser required.

Both scripts:
- Output: `portfolio.pdf` in project root
- Format: A4 with 20mm/15mm margins
- Use the print rules in `css/style.css` (hides header, footer and filters)

### 2. Image Compression

```bash
python jpg_comp.py
```
Currently configured to compress a specific image. Modify the script to change target.

### 3. Deployment Trigger

```bash
python deploy_aliyun.py --host <HOST> --port <PORT>
```
Sends "Deploy!" command via TCP socket to trigger remote deployment on Aliyun server.

## Deployment Process

### Automated Deployment (GitHub Actions)

File: `.github/workflows/aliyun-deploy.yml`

Triggered on: Push to `main` branch

Steps:
1. Checkout code
2. Set up Python 3.10
3. Install pip
4. Send deploy command to Aliyun server using secrets:
   - `secrets.ALIYUN_IP` - Server IP address
   - `secrets.ALIYUN_PORT` - Deployment service port

**Note:** The Aliyun server likely has a TCP listener that:
- Receives the "Deploy!" command
- Pulls latest code from GitHub
- Updates the web server document root

### Manual Deployment

1. Push changes to `main` branch
2. GitHub Actions will trigger automatically
3. Or manually run `deploy_aliyun.py` with correct credentials

## Code Style Guidelines

### HTML
- Use semantic section tags with `id` attributes for navigation
- Comments in English or Chinese depending on context
- Meta tags for SEO and social sharing (Open Graph)
- Inline styles only for dynamic/conditional styling

### CSS
- Use CSS custom properties (variables) for consistent theming
- Responsive rules live at the bottom of `css/style.css` (`@media` queries)
- Class naming: kebab-case (e.g., `.paper-container`, `.timeline-item`)

### JavaScript
- Vanilla JS, no external libraries
- Keep interactions in `js/site.js`; do not reintroduce bandwidth or version logic
- Comments in Chinese (as per existing code style)

### Python
- Docstrings in Chinese describing script purpose
- Type hints encouraged but not strictly enforced
- Use `pathlib.Path` for file operations
- Async/await for Playwright operations

## Testing Instructions

### Manual Testing Checklist

1. **Responsive Design**
   - Test at widths: 320px (mobile), 768px (tablet), 1440px (desktop)
   - Confirm there is no horizontal overflow

2. **Page entry**
   - `index.html` should load the home page directly (no loader)
   - `/main.html?version=dynamic#Research` should redirect to `index.html#Research`

3. **Research Filtering**
   - Click each filter button
   - Verify correct papers shown/hidden
   - Test with JavaScript disabled (fallback is the default First Author list)

4. **Interactions**
   - Open an Abstract detail
   - Click Play GIF on a thumbnail and confirm the animation loads

5. **PDF Export**
   - Verify both export scripts work
   - Check PDF formatting matches web view
   - Confirm images load correctly in PDF

### Browser Compatibility

Target browsers (based on CSS features used):
- Chrome/Edge 80+
- Firefox 75+
- Safari 13+
- Mobile Safari (iOS 13+)
- Chrome for Android

## Security Considerations

1. **Secrets Management**
   - `ALIYUN_IP` and `ALIYUN_PORT` are stored in GitHub Secrets
   - Never commit credentials to repository

2. **Content Security**
   - No CDN/webfont dependencies; fonts use the system font stack
   - No user input handling (static site)
   - No cookies or authentication

3. **Deployment Security**
   - TCP deployment socket should be firewalled
   - Consider adding authentication to deploy command
   - Monitor server logs for unauthorized deployment attempts

## Maintenance Notes

### Adding New Research Papers
1. Locate `#paper` section in `index.html`
2. Copy existing paper entry structure
3. Update: title, authors, venue, links, image
4. Add appropriate `data-categories` attribute (space-separated) for filtering
5. Add `data-gif` on the `<img>` if an animated preview is available
6. Filter counts are recalculated by `js/site.js`; keep the initial numbers in sync for no-JS

### Adding New Projects
1. Locate `#Projects` section
2. Use the `.paper-container` structure (image/video plus `.text`) with GIF and description
3. Place images in `src/images/`
4. Optimize GIFs for web (max ~500KB recommended)

### Image Optimization
- Use WebP format where possible (e.g., `cqjtu_logo.webp`)
- Keep GIFs under 1MB for performance
- Use `jpg_comp.py` for batch compression if needed

### Photo Wall Updates
- Add new images to `src/images/highlights/`
- Add a linked `<img>` in `.photo-grid` (three columns on desktop, two on mobile)
- Images are displayed in a 4:3 crop via `object-fit: cover`

## Dependencies

### Python Packages
```
playwright>=1.40.0    # Browser automation for PDF export
weasyprint>=60.0      # HTML-to-PDF conversion (alternative)
```

### External Resources (CDN)
- None; the page uses a system font stack and local assets

### Browser APIs Used
- Native `<details>` / `<summary>`
- `window.print` events (`beforeprint` / `afterprint`)

---

*Last updated: Based on codebase analysis as of December 2026*
