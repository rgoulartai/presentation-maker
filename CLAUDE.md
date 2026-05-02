# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains guides and templates for creating PowerPoint presentations using the html2pptx library. The focus is on creating Apple-style, minimalist presentations with proper spacing and layout.

## Required Setup

Before creating any presentations, you must:

1. Extract the html2pptx library:
   ```bash
   mkdir -p html2pptx
   tar -xzf /mnt/skills/public/pptx/html2pptx.tgz -C html2pptx
   ```

2. Read the complete documentation:
   - `/mnt/skills/public/pptx/SKILL.md` - Overall workflow
   - `/mnt/skills/public/pptx/html2pptx.md` - HTML to PowerPoint conversion
   - `/mnt/skills/public/pptx/css.md` - Design system variables and utility classes

## Architecture

### File Structure Pattern

For any presentation project:
```
/
├── shared.css              # CSS variables (color palette, fonts, spacing)
├── slide1.html             # Individual slide HTML files
├── slide2.html
├── ...
├── create-presentation.js  # Conversion script using html2pptx
└── html2pptx/             # Extracted library directory
```

### HTML Slide Structure

All slides follow this pattern:
- **Dimensions**: 960px × 540px (16:9 aspect ratio)
- **Title zone**: Full-width wrapper div with explicit dimensions
- **Content zone**: Uses `fill-height` utility class with safe padding

### CSS Variables Architecture

The `shared.css` file defines the design system using CSS custom properties:
- Color palette (surface, primary, muted, foreground colors)
- Typography (font families, weights, sizes, line heights)
- Spacing scale (based on `--spacing` unit, typically 0.25rem)

## Critical Layout Rules

These rules prevent validation errors during HTML-to-PPTX conversion:

### Safe Margins and Spacing
- **Horizontal margins**: Always use 40px minimum (not 20px)
- **Bottom padding**: Add 30px to content containers
- **Bottom clearance**: Keep all content at least 36px (0.5") from bottom edge
- **Consistent spacing scale**: Use 14px, 16px, 20px, 24px, 32px

### Title Wrapper Pattern
```html
<!-- CORRECT: Title wrapped in explicit width div -->
<div style="width: 880px; margin: 0 40px;" class="fit">
  <h1 style="font-size: 48px; margin: 0; font-weight: 700;">Title</h1>
</div>

<!-- WRONG: Styling h1 width directly causes text box to shrink -->
<h1 style="width: 880px; font-size: 48px;">Title</h1>
```

### Safe Body Structure
```html
<body class="col bg-surface" style="width: 960px; height: 540px;">
  <!-- Title zone -->
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1>Title</h1>
  </div>

  <!-- Content zone with safe bottom padding -->
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; padding-bottom: 30px;">
    <!-- Content here -->
  </div>
</body>
```

## Design Patterns

### Apple-Style Color Palette
```css
--color-surface: #ffffff           /* Pure white background */
--color-primary: #0071e3           /* Apple blue */
--color-muted: #f5f5f7             /* Light gray */
--color-surface-foreground: #1d1d1f /* Near black text */
--color-muted-foreground: #86868b  /* Gray text */
```

### Typography Scale
- **Display/Titles**: 48-72px, Arial, weight 600-700
- **Section headers**: 19-24px, Arial, weight 600
- **Body text**: 15-17px, Arial, weight 400
- **Small text**: 12-14px
- **Line height**: 1.4-1.5 for readability

### Common Design Elements

**Numbered circular icons:**
```html
<div style="width: 48px; height: 48px; background: var(--color-primary);
     border-radius: 50%; display: flex; align-items: center; justify-content: center;">
  <span style="color: white; font-size: 24px; font-weight: 700;">1</span>
</div>
```

**Accent cards (for emphasis):**
```html
<div style="background: var(--color-primary); padding: 20px; border-radius: 12px;">
  <p style="color: rgba(255,255,255,0.7); font-weight: 600;">LABEL</p>
  <p style="color: #ffffff; font-weight: 600;">Title</p>
</div>
```

**Muted cards (for standard content):**
```html
<div style="background: var(--color-muted); padding: 20px; border-radius: 12px;">
  <p style="color: var(--color-muted-foreground); font-weight: 600;">LABEL</p>
  <p style="font-weight: 600;">Title</p>
</div>
```

## Development Workflow

### Creating a Presentation

1. **Design planning**: Define color palette, typography, and layout principles
2. **Create shared.css**: Set up CSS variables for the design system
3. **Create slide HTML files**: One file per slide following the safe structure pattern
4. **Create conversion script**: JavaScript file using `html2pptx()` function
5. **Run conversion**: `NODE_PATH="$(npm root -g)" node create-presentation.js`
6. **Validate output**: Convert to PDF and images for visual inspection

### Validation Process

After conversion, always validate the output:
```bash
# Convert PPTX to PDF
soffice --headless --convert-to pdf presentation.pptx

# Convert PDF to images for inspection
pdftoppm -jpeg -r 150 presentation.pdf slide

# View each slide
view slide-01.jpg
view slide-02.jpg
# ... etc.
```

Check for:
- Text not cut off at edges
- Proper spacing from bottom (minimum 0.5")
- Visual alignment of elements
- Contrast and readability
- Consistent spacing

### Common Validation Errors

**"overlaps left boundary"**
- Cause: Insufficient horizontal margins
- Fix: Use `margin: 0 40px` with `width: 880px`

**"ends too close to bottom edge"**
- Cause: Content extends below safe zone
- Fix: Add `padding-bottom: 30px` to content container, reduce font sizes, or reduce gap spacing

**"Title not full width"**
- Cause: H1 styled directly instead of wrapped in div
- Fix: Wrap h1 in div with explicit width

## Key Documentation Files

- [COMPLETE_GUIDE.md](COMPLETE_GUIDE.md): Comprehensive guide with complete code examples for a 10-slide LLM presentation, including all pitfalls, solutions, and validation process
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md): Quick reference checklist and code snippets for common patterns

## Development Philosophy

This project emphasizes:
- **Generous whitespace**: Minimum 40px margins for breathing room
- **Visual hierarchy**: Through font sizes, weights, and color
- **Consistency**: Using CSS variables and standardized spacing scales
- **Validation-first**: Always test output visually before considering complete
- **Pattern reuse**: Documented, reusable design patterns for common elements
