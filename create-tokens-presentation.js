const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");

// Create presentation
const pptx = new pptxgen();
pptx.layout = "LAYOUT_16x9";
pptx.author = "Claude Code";
pptx.title = "Tokens in Large Language Models";

// Slide 1: Title
let slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Tokens", {
  x: 1.5,
  y: 1.8,
  w: 7,
  h: 1,
  fontSize: 64,
  bold: true,
  color: "000000",
  align: "center",
  valign: "middle"
});
slide.addText("The Building Blocks of Large Language Models", {
  x: 1.5,
  y: 2.9,
  w: 7,
  h: 0.5,
  fontSize: 28,
  color: "666666",
  align: "center",
  valign: "middle"
});

// Slide 2: What is a Token?
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("What is a Token?", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
slide.addText("A token is the fundamental unit of text that a large language model processes.", {
  x: 0.75,
  y: 1.5,
  w: 8.5,
  h: 0.5,
  fontSize: 20,
  color: "000000"
});
slide.addShape(pptx.ShapeType.rect, {
  x: 0.75,
  y: 2.2,
  w: 8.5,
  h: 1.2,
  fill: { color: "F0F0F0" },
  line: { type: "none" }
});
slide.addText("DEFINITION", {
  x: 1,
  y: 2.35,
  w: 8,
  h: 0.3,
  fontSize: 14,
  bold: true,
  color: "666666"
});
slide.addText("Tokens are chunks of text that can be as short as one character or as long as one word or more. They represent the smallest meaningful units the model understands.", {
  x: 1,
  y: 2.7,
  w: 8,
  h: 0.6,
  fontSize: 18,
  color: "000000"
});

// Slide 3: Tokenization Example
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Tokenization Example", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
slide.addText('ORIGINAL TEXT', {
  x: 0.75,
  y: 1.5,
  w: 8.5,
  h: 0.3,
  fontSize: 14,
  bold: true,
  color: "666666"
});
slide.addText('"Hello, world!"', {
  x: 0.75,
  y: 1.85,
  w: 8.5,
  h: 0.4,
  fontSize: 24,
  fontFace: "Courier New",
  color: "000000"
});
slide.addText('TOKENIZED', {
  x: 0.75,
  y: 2.6,
  w: 8.5,
  h: 0.3,
  fontSize: 14,
  bold: true,
  color: "666666"
});
const tokens = ["Hello", ",", "world", "!"];
tokens.forEach((token, i) => {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.75 + (i * 2.1),
    y: 3.0,
    w: 1.9,
    h: 0.5,
    fill: { color: "F0F0F0" },
    line: { type: "none" }
  });
  slide.addText(token, {
    x: 0.75 + (i * 2.1),
    y: 3.0,
    w: 1.9,
    h: 0.5,
    fontSize: 20,
    fontFace: "Courier New",
    color: "000000",
    align: "center",
    valign: "middle"
  });
});
slide.addText("Result: 4 tokens", {
  x: 0.75,
  y: 3.8,
  w: 8.5,
  h: 0.3,
  fontSize: 16,
  color: "666666"
});

// Slide 4: Why Tokens Matter
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Why Tokens Matter", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
const reasons = [
  { title: "Processing Unit", desc: "Models process text token by token, not character by character or word by word." },
  { title: "Cost Measurement", desc: "API pricing is typically based on the number of tokens consumed." },
  { title: "Context Limits", desc: "Models have maximum token limits for input and output (context window)." },
  { title: "Vocabulary Building", desc: "Each token maps to a unique ID in the model's vocabulary." }
];
reasons.forEach((reason, i) => {
  const y = 1.5 + (i * 0.8);
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 0.75,
    y: y,
    w: 0.4,
    h: 0.4,
    fill: { color: "000000" }
  });
  slide.addText((i + 1).toString(), {
    x: 0.75,
    y: y,
    w: 0.4,
    h: 0.4,
    fontSize: 18,
    bold: true,
    color: "FFFFFF",
    align: "center",
    valign: "middle"
  });
  slide.addText(reason.title, {
    x: 1.3,
    y: y - 0.05,
    w: 8,
    h: 0.3,
    fontSize: 18,
    bold: true,
    color: "000000"
  });
  slide.addText(reason.desc, {
    x: 1.3,
    y: y + 0.25,
    w: 8,
    h: 0.25,
    fontSize: 16,
    color: "666666"
  });
});

// Slide 5: How Tokenization Works
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("How Tokenization Works", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
const steps = [
  { label: "STEP 1", title: "Text Input", desc: "Raw text is received as a string of characters.", highlight: false },
  { label: "STEP 2", title: "Tokenizer Algorithm", desc: "A tokenizer splits the text using learned patterns (e.g., BPE, WordPiece).", highlight: false },
  { label: "STEP 3", title: "Token IDs", desc: "Each token is converted to a unique numerical ID from the vocabulary.", highlight: false },
  { label: "STEP 4", title: "Model Processing", desc: "Token IDs are fed into the neural network for processing.", highlight: true }
];
steps.forEach((step, i) => {
  const y = 1.4 + (i * 0.85);
  const bgColor = step.highlight ? "000000" : "F0F0F0";
  const textColor = step.highlight ? "FFFFFF" : "000000";
  const labelColor = step.highlight ? "CCCCCC" : "666666";

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.75,
    y: y,
    w: 8.5,
    h: 0.75,
    fill: { color: bgColor },
    line: { type: "none" }
  });
  slide.addText(step.label, {
    x: 1,
    y: y + 0.1,
    w: 8,
    h: 0.2,
    fontSize: 12,
    bold: true,
    color: labelColor
  });
  slide.addText(step.title, {
    x: 1,
    y: y + 0.3,
    w: 8,
    h: 0.2,
    fontSize: 18,
    bold: true,
    color: textColor
  });
  slide.addText(step.desc, {
    x: 1,
    y: y + 0.5,
    w: 8,
    h: 0.2,
    fontSize: 15,
    color: textColor
  });
});

// Slide 6: Subword Tokenization
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Subword Tokenization", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
slide.addText("Common words remain whole, rare words are split", {
  x: 0.75,
  y: 1.3,
  w: 8.5,
  h: 0.3,
  fontSize: 18,
  bold: true,
  color: "000000"
});
slide.addText("Modern LLMs use subword tokenization to balance vocabulary size with flexibility.", {
  x: 0.75,
  y: 1.65,
  w: 8.5,
  h: 0.3,
  fontSize: 16,
  color: "666666"
});
slide.addShape(pptx.ShapeType.rect, {
  x: 0.75,
  y: 2.2,
  w: 4,
  h: 1.3,
  fill: { color: "F0F0F0" },
  line: { type: "none" }
});
slide.addText("COMMON WORD", {
  x: 1,
  y: 2.35,
  w: 3.5,
  h: 0.2,
  fontSize: 12,
  bold: true,
  color: "666666"
});
slide.addText('"running"', {
  x: 1,
  y: 2.65,
  w: 3.5,
  h: 0.3,
  fontSize: 20,
  fontFace: "Courier New",
  color: "000000"
});
slide.addText("→ 1 token", {
  x: 1,
  y: 3.0,
  w: 3.5,
  h: 0.2,
  fontSize: 14,
  color: "666666"
});
slide.addShape(pptx.ShapeType.rect, {
  x: 5.25,
  y: 2.2,
  w: 4,
  h: 1.3,
  fill: { color: "F0F0F0" },
  line: { type: "none" }
});
slide.addText("RARE WORD", {
  x: 5.5,
  y: 2.35,
  w: 3.5,
  h: 0.2,
  fontSize: 12,
  bold: true,
  color: "666666"
});
slide.addText('"extraordinarily"', {
  x: 5.5,
  y: 2.65,
  w: 3.5,
  h: 0.3,
  fontSize: 20,
  fontFace: "Courier New",
  color: "000000"
});
slide.addText("→ 3 tokens", {
  x: 5.5,
  y: 3.0,
  w: 3.5,
  h: 0.2,
  fontSize: 14,
  color: "666666"
});
slide.addText("extra | ordin | arily", {
  x: 5.5,
  y: 3.25,
  w: 3.5,
  h: 0.2,
  fontSize: 14,
  fontFace: "Courier New",
  color: "000000"
});

// Slide 7: Token Count Rules
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Token Count Rules of Thumb", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
const rules = [
  "1 token ≈ 4 characters in English",
  "1 token ≈ ¾ of a word",
  "100 tokens ≈ 75 words"
];
rules.forEach((rule, i) => {
  const y = 1.7 + (i * 0.7);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.7,
    y: y,
    w: 0.05,
    h: 0.5,
    fill: { color: "000000" },
    line: { type: "none" }
  });
  slide.addText(rule, {
    x: 1.1,
    y: y,
    w: 8,
    h: 0.5,
    fontSize: 24,
    bold: true,
    color: "000000",
    valign: "middle"
  });
});
slide.addText("Note: Token counts vary significantly across languages. Non-Latin scripts often require more tokens per character.", {
  x: 0.75,
  y: 4.0,
  w: 8.5,
  h: 0.5,
  fontSize: 15,
  color: "666666"
});

// Slide 8: Context Windows
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Context Windows", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
slide.addText("The context window is the maximum number of tokens a model can process at once", {
  x: 0.75,
  y: 1.3,
  w: 8.5,
  h: 0.3,
  fontSize: 18,
  bold: true,
  color: "000000"
});
slide.addText("This includes both input (prompt) and output (response) tokens combined.", {
  x: 0.75,
  y: 1.65,
  w: 8.5,
  h: 0.3,
  fontSize: 16,
  color: "666666"
});
slide.addShape(pptx.ShapeType.rect, {
  x: 0.75,
  y: 2.2,
  w: 8.5,
  h: 1.8,
  fill: { color: "F0F0F0" },
  line: { type: "none" }
});
slide.addText("EXAMPLE CONTEXT LIMITS", {
  x: 1,
  y: 2.35,
  w: 8,
  h: 0.2,
  fontSize: 12,
  bold: true,
  color: "666666"
});
const models = [
  { name: "GPT-3.5", tokens: "4,096 tokens" },
  { name: "GPT-4", tokens: "8,192 tokens" },
  { name: "GPT-4 Turbo", tokens: "128,000 tokens" },
  { name: "Claude 3", tokens: "200,000 tokens" }
];
models.forEach((model, i) => {
  const y = 2.7 + (i * 0.3);
  slide.addText(model.name, {
    x: 1,
    y: y,
    w: 4,
    h: 0.25,
    fontSize: 16,
    color: "000000"
  });
  slide.addText(model.tokens, {
    x: 5,
    y: y,
    w: 3.5,
    h: 0.25,
    fontSize: 16,
    bold: true,
    color: "000000",
    align: "right"
  });
});

// Slide 9: Special Tokens
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Special Tokens", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
slide.addText("Models use special tokens to mark structural information", {
  x: 0.75,
  y: 1.3,
  w: 8.5,
  h: 0.3,
  fontSize: 16,
  color: "666666"
});
const specialTokens = [
  { name: "[START] / [END]", desc: "Mark the beginning and end of sequences" },
  { name: "[PAD]", desc: "Padding token for batch processing of different length sequences" },
  { name: "[UNK]", desc: "Unknown token for text not in the vocabulary" },
  { name: "[SEP]", desc: "Separator token for distinguishing different parts of input" },
  { name: "[CLS]", desc: "Classification token for sentence-level tasks" }
];
specialTokens.forEach((token, i) => {
  const y = 1.8 + (i * 0.6);
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 0.75,
    y: y + 0.1,
    w: 0.08,
    h: 0.08,
    fill: { color: "000000" }
  });
  slide.addText(token.name, {
    x: 1.1,
    y: y,
    w: 8,
    h: 0.25,
    fontSize: 18,
    bold: true,
    color: "000000"
  });
  slide.addText(token.desc, {
    x: 1.1,
    y: y + 0.25,
    w: 8,
    h: 0.25,
    fontSize: 15,
    color: "666666"
  });
});

// Slide 10: Key Takeaways
slide = pptx.addSlide();
slide.background = { color: "FFFFFF" };
slide.addText("Key Takeaways", {
  x: 0.5,
  y: 0.4,
  w: 9,
  h: 0.6,
  fontSize: 48,
  bold: true,
  color: "000000"
});
const takeaways = [
  "Tokens are the fundamental processing units of LLMs",
  "Subword tokenization balances vocabulary size and flexibility",
  "Token counts determine costs and context limits",
  "Understanding tokens helps optimize prompts and manage usage",
  "Different languages tokenize differently"
];
takeaways.forEach((takeaway, i) => {
  const y = 1.6 + (i * 0.6);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.75,
    y: y,
    w: 0.45,
    h: 0.45,
    fill: { color: "000000" },
    line: { type: "none" }
  });
  slide.addText("✓", {
    x: 0.75,
    y: y,
    w: 0.45,
    h: 0.45,
    fontSize: 18,
    bold: true,
    color: "FFFFFF",
    align: "center",
    valign: "middle"
  });
  slide.addText(takeaway, {
    x: 1.4,
    y: y,
    w: 8,
    h: 0.45,
    fontSize: 17,
    color: "000000",
    valign: "middle"
  });
});

// Save the presentation
pptx.writeFile({ fileName: "tokens-in-llms.pptx" })
  .then(() => {
    console.log("Presentation created successfully: tokens-in-llms.pptx");
  })
  .catch((err) => {
    console.error("Error creating presentation:", err);
  });
