# Complete Guide: Creating an Apple-Style LLM Presentation with html2pptx

## Table of Contents
1. [Prerequisites & Setup](#prerequisites--setup)
2. [Design Planning](#design-planning)
3. [File Structure](#file-structure)
4. [Common Pitfalls & Solutions](#common-pitfalls--solutions)
5. [Complete Code](#complete-code)
6. [Step-by-Step Execution](#step-by-step-execution)
7. [Validation Process](#validation-process)

---

## Prerequisites & Setup

### Required Reading
Before starting, you MUST read these documentation files completely:
1. `/mnt/skills/public/pptx/SKILL.md` - Overall workflow and best practices
2. `/mnt/skills/public/pptx/html2pptx.md` - HTML to PowerPoint conversion guide
3. `/mnt/skills/public/pptx/css.md` - Design system variables and utility classes

### Extract the html2pptx Library
```bash
cd /home/claude
mkdir -p html2pptx
tar -xzf /mnt/skills/public/pptx/html2pptx.tgz -C html2pptx
```

This creates a `html2pptx/` directory with the library files needed for conversion.

---

## Design Planning

### Design Brief
**Project**: LLM and Prompt Engineering Presentation (10 slides)
**Audience**: People with technical background
**Style**: Apple.com inspired - minimalist, elegant, spacious

### Design Decisions

**Color Palette** (Apple-inspired):
- Surface: `#ffffff` (pure white)
- Primary: `#0071e3` (Apple blue)
- Muted: `#f5f5f7` (light gray)
- Text: `#1d1d1f` (near black)
- Muted text: `#86868b` (gray)

**Typography Strategy**:
- Display font: Arial (bold, weight 600-700)
- Content font: Arial (regular, weight 400)
- Size range: 12px-72px
- Line height: 1.4-1.5 for readability

**Layout Principles**:
- Generous whitespace (minimum 40px margins)
- Asymmetric layouts for visual interest
- Consistent spacing (16px, 20px, 24px, 32px gaps)
- Blue accents for emphasis and hierarchy

**Distinctive Design Choice** (Required by html2pptx philosophy):
- Numbered circular icons in blue for step-by-step processes
- Contrasting card layouts (gray vs blue) for comparisons
- Large pullquotes with left border accent

---

## File Structure

Create these files in `/home/claude/`:
```
/home/claude/
├── shared.css           # CSS variables (Apple color palette)
├── slide1.html          # Title slide
├── slide2.html          # What is an LLM?
├── slide3.html          # The Training Process
├── slide4.html          # How LLMs Process Language
├── slide5.html          # Capabilities & Limitations
├── slide6.html          # Why Prompt Engineering Matters
├── slide7.html          # Chain-of-Thought Prompting
├── slide8.html          # Few-Shot Learning
├── slide9.html          # Role & Context Setting
├── slide10.html         # Best Practices
├── create-presentation.js  # Conversion script
└── html2pptx/          # Extracted library (from setup)
```

---

## Common Pitfalls & Solutions

### Pitfall 1: Title Overlapping Left Boundary
**Error**: `<h1> "What is an LLM?": overlaps <body> left boundary by 4px`

**Problem**: Using `margin: 0 20px` with `width: 920px` leaves only 20px margin on each side, which is too close to the edge.

**Solution**: Use `margin: 0 40px` with `width: 880px` for safe 40px margins on each side.

```html
<!-- WRONG -->
<div style="width: 920px; margin: 0 20px;">
  <h1>Title</h1>
</div>

<!-- CORRECT -->
<div style="width: 880px; margin: 0 40px;">
  <h1>Title</h1>
</div>
```

### Pitfall 2: Content Too Close to Bottom Edge
**Error**: `Text box "Result:" ends too close to bottom edge (0.12" from bottom, minimum 0.5" required)`

**Problem**: Content in slides extends too close to the bottom boundary (must be at least 0.5" or ~36px from bottom).

**Solutions**:
1. Add `padding-bottom: 30px` to the content container
2. Reduce font sizes slightly (20px → 19px, 16px → 15px)
3. Reduce gap spacing between elements (20px → 14-16px)
4. Shorten text content

```html
<!-- WRONG -->
<div class="fill-height" style="margin: 0 60px; padding-top: 20px; gap: 20px;">
  <!-- Content too close to bottom -->
</div>

<!-- CORRECT -->
<div class="fill-height" style="margin: 0 60px; padding-top: 20px; padding-bottom: 30px; gap: 14px;">
  <!-- Safe distance from bottom -->
</div>
```

### Pitfall 3: Title Not Full Width
**Problem**: H1 titles shrink to fit content width instead of spanning full width.

**Solution**: Always wrap `<h1>` in a div with explicit width.

```html
<!-- WRONG - h1 shrinks to content width -->
<h1 style="width: 880px;">Title</h1>

<!-- CORRECT - wrapper div enforces width -->
<div style="width: 880px; margin: 0 40px;">
  <h1>Title</h1>
</div>
```

### Pitfall 4: Inconsistent Spacing
**Problem**: Using different margin values across slides creates visual inconsistency.

**Solution**: Use consistent spacing scale (4px base unit):
- 8px: tight spacing within related elements
- 12-16px: gaps between cards/sections
- 20-24px: section padding
- 32-40px: slide margins

---

## Complete Code

### 1. shared.css
```css
:root {
  /* Apple-inspired color palette */
  --color-surface: #ffffff;
  --color-surface-foreground: #1d1d1f;
  
  --color-primary: #0071e3;
  --color-primary-light: #2997ff;
  --color-primary-dark: #0055b3;
  --color-primary-foreground: #ffffff;
  
  --color-secondary: #f5f5f7;
  --color-secondary-foreground: #1d1d1f;
  
  --color-muted: #f5f5f7;
  --color-muted-foreground: #86868b;
  --color-accent: #f5f5f7;
  --color-accent-foreground: #1d1d1f;
  --color-border: #d2d2d7;
  
  /* Typography - Apple-style */
  --font-family-display: Arial, Helvetica, sans-serif;
  --font-weight-display: 600;
  
  --font-family-content: Arial, Helvetica, sans-serif;
  --font-weight-content: 400;
  --font-size-content: 18px;
  --line-height-content: 1.5;
  
  /* Spacing */
  --spacing: 0.25rem;
  --gap: calc(var(--spacing) * 5);
  --radius: 0.75rem;
  --radius-pill: 999em;
}
```

### 2. slide1.html (Title Slide)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col center bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="text-align: center; max-width: 700px;">
    <h1 style="font-size: 72px; margin: 0 0 16px 0; color: var(--color-surface-foreground); font-weight: 700; letter-spacing: -0.02em; line-height: 1.05;">
      Large Language Models
    </h1>
    <p style="font-size: 32px; margin: 0 0 32px 0; color: var(--color-muted-foreground); font-weight: 400;">
      Understanding AI and the Art of Prompting
    </p>
    <div style="height: 2px; width: 60px; background: var(--color-primary); margin: 0 auto;"></div>
  </div>
</body>
</html>
```

### 3. slide2.html (What is an LLM?)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">What is an LLM?</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; display: flex; flex-direction: column; justify-content: center; gap: 24px;">
    <div>
      <p style="font-size: 22px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 600;">Neural Network Architecture</p>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">A large language model is a deep neural network trained on massive text datasets to understand and generate human-like text.</p>
    </div>
    
    <div>
      <p style="font-size: 22px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 600;">Pattern Recognition</p>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">LLMs learn statistical patterns in language—syntax, semantics, context, and even reasoning structures.</p>
    </div>
    
    <div>
      <p style="font-size: 22px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 600;">Scale Matters</p>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Modern LLMs contain billions of parameters, enabling sophisticated language understanding and generation capabilities.</p>
    </div>
  </div>
</body>
</html>
```

### 4. slide3.html (The Training Process)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">The Training Process</h1>
  </div>
  
  <div class="fill-height row" style="margin: 0 60px; padding-top: 20px; gap: 32px;">
    <div style="flex: 1; display: flex; flex-direction: column; gap: 20px;">
      <div style="background: var(--color-muted); padding: 20px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Phase 1</p>
        <p style="font-size: 20px; margin: 0 0 8px 0; color: var(--color-surface-foreground); font-weight: 600;">Pre-training</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Unsupervised learning on vast text corpora. The model learns to predict the next word in sequences.</p>
      </div>
      
      <div style="background: var(--color-muted); padding: 20px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Phase 2</p>
        <p style="font-size: 20px; margin: 0 0 8px 0; color: var(--color-surface-foreground); font-weight: 600;">Fine-tuning</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Supervised training on specific tasks or domains to specialize model behavior and improve performance.</p>
      </div>
    </div>
    
    <div style="flex: 1; display: flex; flex-direction: column; gap: 20px;">
      <div style="background: var(--color-primary); padding: 20px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: rgba(255,255,255,0.7); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Phase 3</p>
        <p style="font-size: 20px; margin: 0 0 8px 0; color: #ffffff; font-weight: 600;">RLHF</p>
        <p style="font-size: 15px; margin: 0; color: #ffffff; line-height: 1.5;">Reinforcement Learning from Human Feedback aligns outputs with human preferences and values.</p>
      </div>
      
      <div style="background: var(--color-muted); padding: 20px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Outcome</p>
        <p style="font-size: 20px; margin: 0 0 8px 0; color: var(--color-surface-foreground); font-weight: 600;">Production Model</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">A helpful, harmless, and honest AI assistant ready for deployment.</p>
      </div>
    </div>
  </div>
</body>
</html>
```

### 5. slide4.html (How LLMs Process Language)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">How LLMs Process Language</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; display: flex; flex-direction: column; justify-content: center;">
    <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 32px;">
      <div style="width: 48px; height: 48px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 24px; font-weight: 700;">1</span>
      </div>
      <div style="flex: 1;">
        <p style="font-size: 20px; margin: 0 0 4px 0; color: var(--color-surface-foreground); font-weight: 600;">Tokenization</p>
        <p style="font-size: 16px; margin: 0; color: var(--color-muted-foreground);">Text is split into tokens—subword units that the model can process.</p>
      </div>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 32px;">
      <div style="width: 48px; height: 48px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 24px; font-weight: 700;">2</span>
      </div>
      <div style="flex: 1;">
        <p style="font-size: 20px; margin: 0 0 4px 0; color: var(--color-surface-foreground); font-weight: 600;">Embedding</p>
        <p style="font-size: 16px; margin: 0; color: var(--color-muted-foreground);">Tokens are converted into high-dimensional vectors capturing semantic meaning.</p>
      </div>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 32px;">
      <div style="width: 48px; height: 48px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 24px; font-weight: 700;">3</span>
      </div>
      <div style="flex: 1;">
        <p style="font-size: 20px; margin: 0 0 4px 0; color: var(--color-surface-foreground); font-weight: 600;">Attention Mechanism</p>
        <p style="font-size: 16px; margin: 0; color: var(--color-muted-foreground);">Transformer layers use self-attention to understand relationships between words in context.</p>
      </div>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 48px; height: 48px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 24px; font-weight: 700;">4</span>
      </div>
      <div style="flex: 1;">
        <p style="font-size: 20px; margin: 0 0 4px 0; color: var(--color-surface-foreground); font-weight: 600;">Generation</p>
        <p style="font-size: 16px; margin: 0; color: var(--color-muted-foreground);">The model predicts the most likely next token, building responses one token at a time.</p>
      </div>
    </div>
  </div>
</body>
</html>
```

### 6. slide5.html (Capabilities & Limitations)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">Capabilities & Limitations</h1>
  </div>
  
  <div class="fill-height row" style="margin: 0 60px; padding-top: 20px; gap: 40px;">
    <div style="flex: 1; display: flex; flex-direction: column; gap: 16px;">
      <p style="font-size: 24px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 700;">Strengths</p>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Natural language understanding and generation</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Complex reasoning and problem-solving</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Code generation and analysis</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Context retention within conversations</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Multilingual capabilities</p>
      </div>
    </div>
    
    <div style="flex: 1; display: flex; flex-direction: column; gap: 16px;">
      <p style="font-size: 24px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 700;">Limitations</p>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-muted-foreground); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">No real-time information access</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-muted-foreground); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Can generate plausible but incorrect information</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-muted-foreground); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Limited by training data cutoff</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-muted-foreground); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Context window constraints</p>
      </div>
      
      <div style="display: flex; gap: 12px; align-items: flex-start;">
        <div style="width: 6px; height: 6px; background: var(--color-muted-foreground); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
        <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Struggles with precise calculations</p>
      </div>
    </div>
  </div>
</body>
</html>
```

### 7. slide6.html (Why Prompt Engineering Matters)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">Why Prompt Engineering Matters</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; display: flex; flex-direction: column; justify-content: center; gap: 32px;">
    <div style="border-left: 4px solid var(--color-primary); padding-left: 24px;">
      <p style="font-size: 28px; margin: 0; color: var(--color-surface-foreground); font-weight: 600; line-height: 1.3;">
        The quality of your output is directly proportional to the quality of your input.
      </p>
    </div>
    
    <div style="display: flex; gap: 24px; margin-top: 16px;">
      <div style="flex: 1;">
        <p style="font-size: 18px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 600;">Precision</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Well-crafted prompts yield more accurate, relevant responses.</p>
      </div>
      
      <div style="flex: 1;">
        <p style="font-size: 18px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 600;">Efficiency</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Reduce iterations and get the right answer faster.</p>
      </div>
      
      <div style="flex: 1;">
        <p style="font-size: 18px; margin: 0 0 8px 0; color: var(--color-primary); font-weight: 600;">Control</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Guide tone, style, format, and level of detail effectively.</p>
      </div>
    </div>
  </div>
</body>
</html>
```

### 8. slide7.html (Chain-of-Thought Prompting)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">Chain-of-Thought Prompting</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; padding-bottom: 30px; display: flex; flex-direction: column; justify-content: center; gap: 14px;">
    <div>
      <p style="font-size: 19px; margin: 0 0 6px 0; color: var(--color-surface-foreground); font-weight: 600;">The Concept</p>
      <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.4;">Encourage the model to show its reasoning process step-by-step.</p>
    </div>
    
    <div style="background: var(--color-muted); padding: 14px; border-radius: 12px;">
      <p style="font-size: 12px; margin: 0 0 6px 0; color: var(--color-muted-foreground); font-weight: 600;">WEAK PROMPT</p>
      <p style="font-size: 14px; margin: 0; color: var(--color-surface-foreground); font-family: 'Courier New', monospace;">What is 47 × 23?</p>
    </div>
    
    <div style="background: var(--color-primary); padding: 14px; border-radius: 12px;">
      <p style="font-size: 12px; margin: 0 0 6px 0; color: rgba(255,255,255,0.7); font-weight: 600;">STRONG PROMPT</p>
      <p style="font-size: 14px; margin: 0; color: #ffffff; font-family: 'Courier New', monospace; line-height: 1.5;">Calculate 47 × 23. Think step by step:<br>1. Break down the multiplication<br>2. Show your work</p>
    </div>
    
    <div>
      <p style="font-size: 15px; margin: 0; color: var(--color-muted-foreground); line-height: 1.4;"><strong>Result:</strong> More accurate with visible reasoning.</p>
    </div>
  </div>
</body>
</html>
```

### 9. slide8.html (Few-Shot Learning)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">Few-Shot Learning</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; padding-bottom: 30px; display: flex; flex-direction: column; justify-content: center; gap: 16px;">
    <div>
      <p style="font-size: 19px; margin: 0 0 8px 0; color: var(--color-surface-foreground); font-weight: 600;">The Concept</p>
      <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.4;">Provide examples of desired input-output pairs to teach the model the pattern.</p>
    </div>
    
    <div style="background: var(--color-muted); padding: 16px; border-radius: 12px;">
      <p style="font-size: 12px; margin: 0 0 10px 0; color: var(--color-muted-foreground); font-weight: 600;">EXAMPLE STRUCTURE</p>
      <p style="font-size: 13px; margin: 0 0 6px 0; color: var(--color-surface-foreground); font-family: 'Courier New', monospace; line-height: 1.5;">
        Input: "The movie was fantastic!"<br>
        Output: Positive
      </p>
      <p style="font-size: 13px; margin: 0 0 6px 0; color: var(--color-surface-foreground); font-family: 'Courier New', monospace; line-height: 1.5;">
        Input: "I'm disappointed with the service."<br>
        Output: Negative
      </p>
      <p style="font-size: 13px; margin: 0; color: var(--color-primary); font-family: 'Courier New', monospace; line-height: 1.5;">
        Input: "The product exceeded expectations."<br>
        Output: ?
      </p>
    </div>
    
    <div>
      <p style="font-size: 15px; margin: 0; color: var(--color-muted-foreground); line-height: 1.4;"><strong>Best For:</strong> Classification, formatting, style matching.</p>
    </div>
  </div>
</body>
</html>
```

### 10. slide9.html (Role & Context Setting)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">Role & Context Setting</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; display: flex; flex-direction: column; justify-content: center; gap: 24px;">
    <div>
      <p style="font-size: 20px; margin: 0 0 12px 0; color: var(--color-surface-foreground); font-weight: 600;">The Concept</p>
      <p style="font-size: 16px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">Define the model's role, expertise level, and context to shape its responses appropriately.</p>
    </div>
    
    <div style="display: flex; gap: 20px;">
      <div style="flex: 1; background: var(--color-muted); padding: 18px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600;">ROLE</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">"You are a senior software architect..."</p>
      </div>
      
      <div style="flex: 1; background: var(--color-muted); padding: 18px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600;">AUDIENCE</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">"Explain this to a beginner..."</p>
      </div>
      
      <div style="flex: 1; background: var(--color-muted); padding: 18px; border-radius: 12px;">
        <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600;">CONSTRAINTS</p>
        <p style="font-size: 15px; margin: 0; color: var(--color-surface-foreground); line-height: 1.5;">"Use only Python 3.10 features..."</p>
      </div>
    </div>
    
    <div style="background: var(--color-primary); padding: 20px; border-radius: 12px;">
      <p style="font-size: 14px; margin: 0 0 8px 0; color: rgba(255,255,255,0.7); font-weight: 600;">FULL EXAMPLE</p>
      <p style="font-size: 14px; margin: 0; color: #ffffff; font-family: 'Courier New', monospace; line-height: 1.6;">You are an experienced data scientist. Explain gradient descent to a product manager who needs to understand it for stakeholder communication. Use business analogies and avoid mathematical notation.</p>
    </div>
  </div>
</body>
</html>
```

### 11. slide10.html (Best Practices)
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="shared.css">
</head>
<body class="col bg-surface" style="width: 960px; height: 540px; position: relative;">
  <div style="width: 880px; margin: 0 40px; padding-top: 28px;" class="fit">
    <h1 style="font-size: 48px; margin: 0; font-weight: 700; color: var(--color-surface-foreground);">Prompt Engineering Best Practices</h1>
  </div>
  
  <div class="fill-height" style="margin: 0 60px; padding-top: 20px; display: flex; flex-direction: column; justify-content: center; gap: 18px;">
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 40px; height: 40px; background: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 20px; font-weight: 700;">✓</span>
      </div>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); font-weight: 500;">Be specific and explicit about what you want</p>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 40px; height: 40px; background: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 20px; font-weight: 700;">✓</span>
      </div>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); font-weight: 500;">Provide context and constraints upfront</p>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 40px; height: 40px; background: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 20px; font-weight: 700;">✓</span>
      </div>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); font-weight: 500;">Use examples to demonstrate desired format or style</p>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 40px; height: 40px; background: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 20px; font-weight: 700;">✓</span>
      </div>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); font-weight: 500;">Break complex tasks into smaller, sequential steps</p>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 40px; height: 40px; background: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 20px; font-weight: 700;">✓</span>
      </div>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); font-weight: 500;">Iterate and refine based on outputs</p>
    </div>
    
    <div style="display: flex; gap: 16px; align-items: center;">
      <div style="width: 40px; height: 40px; background: var(--color-primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
        <span style="color: white; font-size: 20px; font-weight: 700;">✓</span>
      </div>
      <p style="font-size: 17px; margin: 0; color: var(--color-surface-foreground); font-weight: 500;">Specify output format (markdown, JSON, code, etc.)</p>
    </div>
  </div>
</body>
</html>
```

### 12. create-presentation.js
```javascript
const pptxgen = require("pptxgenjs");
const { html2pptx } = require("./html2pptx");

async function createPresentation() {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_16x9";
  
  // Add all slides
  await html2pptx("slide1.html", pptx);
  await html2pptx("slide2.html", pptx);
  await html2pptx("slide3.html", pptx);
  await html2pptx("slide4.html", pptx);
  await html2pptx("slide5.html", pptx);
  await html2pptx("slide6.html", pptx);
  await html2pptx("slide7.html", pptx);
  await html2pptx("slide8.html", pptx);
  await html2pptx("slide9.html", pptx);
  await html2pptx("slide10.html", pptx);
  
  // Save the presentation
  await pptx.writeFile("llm-presentation.pptx");
  console.log("Presentation created successfully!");
}

createPresentation().catch(console.error);
```

---

## Step-by-Step Execution

### Step 1: Read Documentation
```bash
# Read ALL skill documentation COMPLETELY
view /mnt/skills/public/pptx/SKILL.md
view /mnt/skills/public/pptx/html2pptx.md
view /mnt/skills/public/pptx/css.md
```

### Step 2: Setup Environment
```bash
cd /home/claude
mkdir -p html2pptx
tar -xzf /mnt/skills/public/pptx/html2pptx.tgz -C html2pptx
```

### Step 3: Create All Files
Create all 12 files listed in the "Complete Code" section above:
- `shared.css`
- `slide1.html` through `slide10.html`
- `create-presentation.js`

### Step 4: Run Conversion
```bash
cd /home/claude
NODE_PATH="$(npm root -g)" node create-presentation.js 2>&1
```

**Expected output**: `Presentation created successfully!`

### Step 5: Validate Visual Quality
```bash
# Convert to PDF
soffice --headless --convert-to pdf llm-presentation.pptx

# Convert PDF to images
pdftoppm -jpeg -r 150 llm-presentation.pdf slide
```

### Step 6: Inspect Each Slide
```bash
# View each generated image
view /home/claude/slide-01.jpg
view /home/claude/slide-02.jpg
# ... continue for all 10 slides
```

**Check for**:
- Text cutoff at edges
- Text overlapping shapes
- Proper spacing from bottom edge
- Visual alignment
- Contrast issues

### Step 7: Copy to Output Directory
```bash
cp /home/claude/llm-presentation.pptx /mnt/user-data/outputs/
```

### Step 8: Present to User
```bash
present_files ["/mnt/user-data/outputs/llm-presentation.pptx"]
```

---

## Validation Process

### Critical Validation Checks

**1. Title Positioning**
- ✓ Titles are full width (880px with 40px margins)
- ✓ Titles are wrapped in div, not just styled directly
- ✓ No text overlapping left/right boundaries

**2. Bottom Spacing**
- ✓ All content has at least 0.5" (36px) from bottom edge
- ✓ Use `padding-bottom: 30px` on content containers when needed
- ✓ Last element on slide is not too close to bottom

**3. Content Alignment**
- ✓ Elements are properly aligned horizontally
- ✓ Consistent spacing between elements (14-24px gaps)
- ✓ Card layouts are aligned at same y-position

**4. Visual Hierarchy**
- ✓ Font sizes follow hierarchy (48px titles → 22px headers → 17px body)
- ✓ Blue accent color used consistently
- ✓ Sufficient contrast between text and backgrounds

**5. Design Consistency**
- ✓ All slides use same margin structure (40px horizontal)
- ✓ Consistent border radius on cards (12px)
- ✓ Consistent padding in cards (14-20px)

### When Validation Fails

If you encounter errors during conversion:

**Error Pattern 1**: "overlaps <body> left boundary"
→ Increase horizontal margins (use 40px instead of 20px)

**Error Pattern 2**: "ends too close to bottom edge"
→ Add `padding-bottom: 30px` to content container
→ Reduce font sizes by 1-2px
→ Reduce gap spacing by 2-4px
→ Shorten text content

**Error Pattern 3**: "overlaps <body> bottom boundary"
→ Reduce overall content on slide
→ Make spacing more compact
→ Split content into multiple slides if necessary

---

## Key Lessons Learned

### DO's
✓ **Always use 40px horizontal margins** for safe spacing
✓ **Add padding-bottom: 30px** to content containers to avoid bottom edge issues
✓ **Wrap h1 titles in divs** with explicit width to enforce full-width text boxes
✓ **Use consistent spacing scale** (14px, 16px, 20px, 24px, 32px)
✓ **Test font sizes** at smaller sizes (15-17px) for better fit
✓ **Use flex layouts** with proper gap properties for spacing
✓ **Create contrast** with blue accent cards vs gray cards

### DON'Ts
✗ Don't use margins less than 40px horizontally
✗ Don't style h1 width directly (text box will shrink)
✗ Don't assume content will fit without validation
✗ Don't use inconsistent spacing across slides
✗ Don't place content closer than 36px from bottom
✗ Don't use overly large font sizes that might overflow
✗ Don't forget to add `padding-bottom` on content containers

---

## Design Pattern Library

### Pattern 1: Numbered Circular Icons
```html
<div style="display: flex; gap: 16px; align-items: center; margin-bottom: 32px;">
  <div style="width: 48px; height: 48px; background: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
    <span style="color: white; font-size: 24px; font-weight: 700;">1</span>
  </div>
  <div style="flex: 1;">
    <p style="font-size: 20px; margin: 0 0 4px 0; font-weight: 600;">Title</p>
    <p style="font-size: 16px; margin: 0; color: var(--color-muted-foreground);">Description</p>
  </div>
</div>
```

### Pattern 2: Contrasting Cards (Gray vs Blue)
```html
<!-- Gray card -->
<div style="background: var(--color-muted); padding: 20px; border-radius: 12px;">
  <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600;">LABEL</p>
  <p style="font-size: 20px; margin: 0 0 8px 0; font-weight: 600;">Title</p>
  <p style="font-size: 15px; margin: 0; line-height: 1.5;">Description text</p>
</div>

<!-- Blue accent card -->
<div style="background: var(--color-primary); padding: 20px; border-radius: 12px;">
  <p style="font-size: 14px; margin: 0 0 8px 0; color: rgba(255,255,255,0.7); font-weight: 600;">LABEL</p>
  <p style="font-size: 20px; margin: 0 0 8px 0; color: #ffffff; font-weight: 600;">Title</p>
  <p style="font-size: 15px; margin: 0; color: #ffffff; line-height: 1.5;">Description text</p>
</div>
```

### Pattern 3: Pullquote with Border Accent
```html
<div style="border-left: 4px solid var(--color-primary); padding-left: 24px;">
  <p style="font-size: 28px; margin: 0; font-weight: 600; line-height: 1.3;">
    Important statement or quote that deserves emphasis.
  </p>
</div>
```

### Pattern 4: Three-Column Card Layout
```html
<div style="display: flex; gap: 20px;">
  <div style="flex: 1; background: var(--color-muted); padding: 18px; border-radius: 12px;">
    <p style="font-size: 14px; margin: 0 0 8px 0; color: var(--color-muted-foreground); font-weight: 600;">LABEL</p>
    <p style="font-size: 15px; margin: 0; line-height: 1.5;">Content</p>
  </div>
  <!-- Repeat for 2nd and 3rd columns -->
</div>
```

### Pattern 5: Bullet List with Custom Dots
```html
<div style="display: flex; gap: 12px; align-items: flex-start;">
  <div style="width: 6px; height: 6px; background: var(--color-primary); border-radius: 50%; margin-top: 8px; flex-shrink: 0;"></div>
  <p style="font-size: 16px; margin: 0; line-height: 1.5;">List item text goes here</p>
</div>
```

---

## Troubleshooting Guide

### Issue: Conversion Script Fails with Validation Error
**Symptom**: Script exits with error message about text boundaries

**Diagnosis**:
1. Read the error message carefully
2. Identify which slide and element is causing the issue
3. Check if it's a left/right boundary issue or bottom boundary issue

**Solution**:
- For left/right issues: Increase horizontal margins to 40px
- For bottom issues: Add `padding-bottom: 30px`, reduce font sizes, or reduce gaps

### Issue: Presentation Looks Different in PowerPoint
**Symptom**: Slides look good in preview but wrong in PowerPoint

**Diagnosis**: Font rendering or layout differences

**Solution**:
- Stick to web-safe fonts (Arial, Helvetica, Courier New)
- Use explicit dimensions and margins
- Test by converting to PDF and viewing images

### Issue: Text Wrapping Unexpectedly
**Symptom**: Text wraps to multiple lines when it shouldn't

**Diagnosis**: Text box width is too narrow

**Solution**:
- Ensure titles are wrapped in full-width div (880px)
- Use proper flex layouts with `flex: 1` for expanding elements
- Check that container widths allow adequate space

---

## Summary

This guide provides everything needed to recreate the Apple-style LLM presentation:

1. **Design Philosophy**: Minimalist, Apple-inspired with generous whitespace
2. **Color Palette**: White, blue accent (#0071e3), gray muted tones
3. **Safe Margins**: Always use 40px horizontal margins, 30px bottom padding
4. **Typography**: Arial font family, 48px titles, 17-22px body text
5. **Validation**: Convert to PDF → images → inspect each slide visually
6. **Common Issues**: Title positioning, bottom spacing, content overflow

By following this guide exactly, any AI agent should be able to replicate the presentation successfully on the first try, avoiding the pitfalls encountered during development.
