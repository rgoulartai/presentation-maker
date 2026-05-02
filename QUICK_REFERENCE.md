# Quick Reference: Creating PowerPoint Presentations with html2pptx

## Before You Start
- [ ] Read `/mnt/skills/public/pptx/SKILL.md` completely
- [ ] Read `/mnt/skills/public/pptx/html2pptx.md` completely  
- [ ] Read `/mnt/skills/public/pptx/css.md` completely
- [ ] Extract html2pptx library: `mkdir -p html2pptx && tar -xzf /mnt/skills/public/pptx/html2pptx.tgz -C html2pptx`

## Critical Rules (Must Follow)

### Spacing Rules
✓ Use **40px horizontal margins** (not 20px)
✓ Use **30px bottom padding** on content containers
✓ Keep content **36px minimum** from bottom edge
✓ Use consistent spacing: 14px, 16px, 20px, 24px, 32px

### Title Rules
✓ Wrap `<h1>` in a `<div>` with explicit width
✓ Use `width: 880px; margin: 0 40px` for title wrapper
✓ Never style h1 width directly

### Safe HTML Structure
```html
<body class="col bg-surface" style="width: 960px; height: 540px;">
  <!-- Title zone -->
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700;">Title</h1>
  </div>
  
  <!-- Content zone with safe bottom padding -->
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; padding-bottom: 30px;">
    <!-- Your content here -->
  </div>
</body>
```

### Font Sizes (Apple Style)
- **Titles**: 48-72px
- **Section headers**: 19-24px
- **Body text**: 15-17px
- **Small text**: 12-14px
- **Line height**: 1.4-1.5

### Colors (Apple Palette)
```css
--color-surface: #ffffff
--color-primary: #0071e3
--color-muted: #f5f5f7
--color-surface-foreground: #1d1d1f
--color-muted-foreground: #86868b
```

## Execution Steps

1. **Create shared.css** with CSS variables
2. **Create slide1.html through slide10.html** with content
3. **Create create-presentation.js** conversion script
4. **Run conversion**: `NODE_PATH="$(npm root -g)" node create-presentation.js`
5. **Validate visually**:
   - `soffice --headless --convert-to pdf presentation.pptx`
   - `pdftoppm -jpeg -r 150 presentation.pdf slide`
   - View each slide image
6. **Copy to output**: `cp presentation.pptx /mnt/user-data/outputs/`
7. **Present to user**: `present_files ["/mnt/user-data/outputs/presentation.pptx"]`

## Common Errors & Fixes

### "overlaps <body> left boundary"
❌ `<div style="width: 920px; margin: 0 20px;">`
✓ `<div style="width: 880px; margin: 0 40px;">`

### "ends too close to bottom edge"
❌ `<div class="fill-height" style="padding-top: 20px;">`
✓ `<div class="fill-height" style="padding-top: 20px; padding-bottom: 30px;">`

### Title not full width
❌ `<h1 style="width: 880px;">Title</h1>`
✓ `<div style="width: 880px; margin: 0 40px;"><h1>Title</h1></div>`

## Design Patterns

### Numbered Circle Icon
```html
<div style="display: flex; gap: 16px; align-items: center;">
  <div style="width: 48px; height: 48px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
    <span style="color: white; font-size: 24px; font-weight: 700;">1</span>
  </div>
  <div style="flex: 1;">
    <p style="font-size: 20px; margin: 0 0 4px 0; font-weight: 600;">Title</p>
    <p style="font-size: 16px; margin: 0;">Description</p>
  </div>
</div>
```

### Blue Accent Card
```html
<div style="background: var(--color-primary); padding: 20px; border-radius: 12px;">
  <p style="font-size: 14px; margin: 0 0 8px 0; color: rgba(255,255,255,0.7); font-weight: 600;">LABEL</p>
  <p style="font-size: 20px; margin: 0 0 8px 0; color: #ffffff; font-weight: 600;">Title</p>
  <p style="font-size: 15px; margin: 0; color: #ffffff;">Content</p>
</div>
```

### Gray Card
```html
<div style="background: var(--color-muted); padding: 20px; border-radius: 12px;">
  <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600;">LABEL</p>
  <p style="font-size: 20px; margin: 0 0 8px 0; font-weight: 600;">Title</p>
  <p style="font-size: 15px; margin: 0;">Content</p>
</div>
```

## Validation Checklist

Before presenting to user:
- [ ] All titles are full-width and not cut off
- [ ] No content overlaps slide boundaries
- [ ] Minimum 36px space from bottom edge
- [ ] Consistent spacing throughout
- [ ] Blue accent used strategically
- [ ] Text is readable with good contrast
- [ ] Cards/elements are horizontally aligned
- [ ] Font sizes create clear hierarchy

## Remember
- Read documentation FIRST
- Test by converting to images
- Fix errors before proceeding
- Use consistent patterns across slides
- Validate EVERY slide visually
