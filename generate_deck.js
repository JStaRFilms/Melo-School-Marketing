const pptxgen = require("pptxgenjs");
const path = require("path");

console.log("Initializing PowerPoint generation...");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Melo School OS Team";
pres.title = "Melo School OS - Demo Walkthrough";

// Color Palette
const COLORS = {
  INK: "0A0A0A",       // Dark charcoal
  PAPER: "FAFAF8",     // Ivory background
  STONE: "1C1917",     // Deep stone text
  MUTED: "706A61",     // Muted text
  BORDER: "E7E5E4",    // Gray border
  GOLD: "CA8A04",      // Melo Gold
  SPRUCE: "143A2F",    // Spruce Green
  WHITE: "FFFFFF"      // Pure white
};

// Common Font Pairing
const FONTS = {
  HEADER: "Georgia",
  BODY: "Calibri"
};

// Absolute image paths in the workspace
const IMG_DIR = "c:\\CreativeOS\\Vanta\\Melo-School-Marketing";
const IMAGES = {
  LOGO: path.join(IMG_DIR, "melo-gold-monogram-logo.png"),
  DEVICES: path.join(IMG_DIR, "melo-ivory-device-mockups.png"),
  TABLET: path.join(IMG_DIR, "melo-school-owner-tablet-portrait.png"),
  DASHBOARD: path.join(IMG_DIR, "melo-dark-command-dashboard-mockup.png"),
  MOCKUP: path.join(IMG_DIR, "melo_product_mockup_1779546006473.png")
};

// ==========================================
// SLIDE 1: TAKE 01 — Hook (Dark Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.INK };

  // Watermark at the top
  slide.addText("MELO SCHOOL OS  |  DEMO WALKTHROUGH", {
    x: 0.5,
    y: 0.8,
    w: 9.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    align: "center",
    charSpacing: 4
  });

  // Main hook title
  slide.addText([
    { text: `"Your school runs on Excel, WhatsApp, and hope."`, options: { fontFace: FONTS.HEADER, fontSize: 32, italic: true } }
  ], {
    x: 0.5,
    y: 2.0,
    w: 9.0,
    h: 1.5,
    color: COLORS.PAPER,
    align: "center",
    valign: "middle"
  });

  // Animated gold underline shape
  slide.addShape(pres.shapes.LINE, {
    x: 3.2,
    y: 3.5,
    w: 3.6,
    h: 0,
    line: { color: COLORS.GOLD, width: 2 }
  });

  slide.addNotes("Voiceover:\n\"Your school runs on Excel, WhatsApp, and hope.\"\n\nTake 1: 5 seconds. Hard stop.");
}

// ==========================================
// SLIDE 2: TAKE 02 — The Problem (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("MELO SCHOOL OS", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("The Problem", {
    x: 0.6,
    y: 0.6,
    w: 5.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 26,
    color: COLORS.INK,
    bold: true
  });

  // Problem Cards (3 Columns)
  const cards = [
    {
      num: "01",
      title: "Scattered Records",
      body: "Student profiles, academic records, and fee histories are scattered across paper registers, Excel files, and WhatsApp chats."
    },
    {
      num: "02",
      title: "Manual Results",
      body: "End-of-term marks and grade calculations are compiled manually, leading to error-prone broadsheets and days of exhausted effort."
    },
    {
      num: "03",
      title: "Fee Chasing Stress",
      body: "School owners are constantly tracking bank alerts, reconciling accounts manually, and chasing parents for fees on WhatsApp."
    }
  ];

  const cardW = 2.7;
  const cardH = 3.3;
  const startX = 0.6;
  const gap = 0.35;

  cards.forEach((card, idx) => {
    const x = startX + idx * (cardW + gap);
    const y = 1.5;

    // Card Base
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x,
      y,
      w: cardW,
      h: cardH,
      fill: { color: COLORS.WHITE },
      line: { color: COLORS.BORDER, width: 1 },
      rectRadius: 0.05
    });

    // Number Oval Highlight
    slide.addShape(pres.shapes.OVAL, {
      x: x + (cardW - 0.45) / 2,
      y: y + 0.3,
      w: 0.45,
      h: 0.45,
      fill: { color: COLORS.PAPER }
    });

    // Number Text
    slide.addText(card.num, {
      x: x + (cardW - 0.45) / 2,
      y: y + 0.3,
      w: 0.45,
      h: 0.45,
      fontFace: FONTS.BODY,
      fontSize: 12,
      color: COLORS.GOLD,
      bold: true,
      align: "center",
      valign: "middle"
    });

    // Card Title
    slide.addText(card.title, {
      x: x + 0.1,
      y: y + 0.9,
      w: cardW - 0.2,
      h: 0.4,
      fontFace: FONTS.HEADER,
      fontSize: 16,
      color: COLORS.INK,
      bold: true,
      align: "center"
    });

    // Card Body
    slide.addText(card.body, {
      x: x + 0.15,
      y: y + 1.4,
      w: cardW - 0.3,
      h: 1.7,
      fontFace: FONTS.BODY,
      fontSize: 11,
      color: COLORS.MUTED,
      align: "center",
      lineSpacing: 16
    });
  });

  slide.addNotes("Voiceover:\n\"Every term, the same cycle. Scattered student records. Manual result compilation. Chasing parents for fees on WhatsApp. It's exhausting.\"\n\nTake 2: 10 seconds.");
}

// ==========================================
// SLIDE 3: TAKE 03 — The Reveal / Dashboard (Dark Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.INK };

  // Top Watermark
  slide.addText("THE REVEAL", {
    x: 0.6,
    y: 0.5,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Left Column Text
  slide.addText("Melo School OS", {
    x: 0.6,
    y: 1.5,
    w: 4.5,
    h: 0.8,
    fontFace: FONTS.HEADER,
    fontSize: 38,
    color: COLORS.GOLD,
    bold: true
  });

  slide.addText("One connected system.", {
    x: 0.6,
    y: 2.3,
    w: 4.5,
    h: 0.5,
    fontFace: FONTS.HEADER,
    fontSize: 20,
    color: COLORS.PAPER,
    italic: true
  });

  slide.addText("Admin. Results. Fees. Parents. Teachers. Everything your school needs — operating in absolute harmony, from a single secure login.", {
    x: 0.6,
    y: 3.0,
    w: 4.2,
    h: 1.5,
    fontFace: FONTS.BODY,
    fontSize: 13,
    color: COLORS.PAPER,
    lineSpacing: 20
  });

  // Right Column: Monogram Logo
  slide.addImage({
    path: IMAGES.LOGO,
    x: 5.4,
    y: 1.0,
    w: 3.8,
    h: 3.8,
    sizing: { type: "contain" }
  });

  slide.addNotes("Voiceover:\n\"Melo School OS replaces all of that with one connected system. Admin. Results. Fees. Parents. Teachers. Everything your school needs — in one place.\"\n\nTake 3: 15 seconds.");
}

// ==========================================
// SLIDE 4: TAKE 04 — Academic Core (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("ACADEMIC STRUCTURE", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("Student Records & Classes", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // Left column: Bullet details
  slide.addText("All structured. No more spreadsheets.", {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.4,
    fontFace: FONTS.HEADER,
    fontSize: 18,
    color: COLORS.GOLD,
    bold: true
  });

  slide.addText([
    { text: "Set it up once: ", options: { bold: true, color: COLORS.INK } },
    { text: "Define classes, subjects, sessions, and terms. Everything else maps back to this structure.\n\n", options: { color: COLORS.MUTED } },
    { text: "Searchable student profiles: ", options: { bold: true, color: COLORS.INK } },
    { text: "Access attendance, parents' contacts, photo ID, and termly performance instantly.\n\n", options: { color: COLORS.MUTED } },
    { text: "Connected database: ", options: { bold: true, color: COLORS.INK } },
    { text: "Academic rosters sync automatically with fee billing schemas and parent views.", options: { color: COLORS.MUTED } }
  ], {
    x: 0.6,
    y: 1.9,
    w: 4.2,
    h: 3.2,
    fontFace: FONTS.BODY,
    fontSize: 12,
    lineSpacing: 18
  });

  // Right column: Tablet Mockup
  slide.addImage({
    path: IMAGES.TABLET,
    x: 5.2,
    y: 1.1,
    w: 4.2,
    h: 3.8,
    sizing: { type: "contain" }
  });

  slide.addNotes("Voiceover:\n\"Once your school structure is set up — classes, subjects, sessions, terms — everything else builds on top of it. Student records are searchable and organized. You set it up once, and results, billing, and parent access all use the same data. No more rebuilding spreadsheets every session.\"\n\nTake 4: 30 seconds.");
}

// ==========================================
// SLIDE 5: TAKE 05 — Results Entry (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("ACADEMIC PERFORMANCE", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("Results Entry & Report Cards", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // 3-Step Horizontal Process
  const steps = [
    {
      num: "01",
      title: "Direct Score Entry",
      body: "Teachers enter marks for continuous assessments and exams directly into their secure portal. Simple grids on mobile or desktop."
    },
    {
      num: "02",
      title: "Automatic Computation",
      body: "The system instantly aggregates scores, compiles broadsheets, and calculates grades automatically based on your grading scale."
    },
    {
      num: "03",
      title: "Branded Report Cards",
      body: "Generates professional, school-branded report cards complete with principal signatures and digital teacher remarks."
    }
  ];

  const cardW = 2.7;
  const cardH = 3.3;
  const startX = 0.6;
  const gap = 0.35;

  steps.forEach((step, idx) => {
    const x = startX + idx * (cardW + gap);
    const y = 1.5;

    // Card Base
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x,
      y,
      w: cardW,
      h: cardH,
      fill: { color: COLORS.WHITE },
      line: { color: COLORS.BORDER, width: 1 },
      rectRadius: 0.05
    });

    // Check Circle Accent
    slide.addShape(pres.shapes.OVAL, {
      x: x + (cardW - 0.45) / 2,
      y: y + 0.3,
      w: 0.45,
      h: 0.45,
      fill: { color: COLORS.SPRUCE }
    });

    // Check Icon / Number
    slide.addText("✓", {
      x: x + (cardW - 0.45) / 2,
      y: y + 0.3,
      w: 0.45,
      h: 0.45,
      fontFace: FONTS.BODY,
      fontSize: 14,
      color: COLORS.PAPER,
      bold: true,
      align: "center",
      valign: "middle"
    });

    // Card Title
    slide.addText(step.title, {
      x: x + 0.1,
      y: y + 0.9,
      w: cardW - 0.2,
      h: 0.4,
      fontFace: FONTS.HEADER,
      fontSize: 16,
      color: COLORS.INK,
      bold: true,
      align: "center"
    });

    // Card Body
    slide.addText(step.body, {
      x: x + 0.15,
      y: y + 1.4,
      w: cardW - 0.3,
      h: 1.7,
      fontFace: FONTS.BODY,
      fontSize: 11,
      color: COLORS.MUTED,
      align: "center",
      lineSpacing: 16
    });
  });

  slide.addNotes("Voiceover:\n\"This is usually where schools waste the most time. With Melo, teachers enter assessment and exam scores directly into the system. The system calculates grades, compiles the broadsheet, and generates report cards that match your school's format. Clean, branded, and professional — every single term, without rebuilding spreadsheets from scratch.\"\n\nTake 5: 40 seconds.");
}

// ==========================================
// SLIDE 6: TAKE 06 — Billing & Fees (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("SCHOOL FINANCES", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("Billing & Fee Collections", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // Left Column Bullet Info
  slide.addText("Who paid. Who owes. Instantly.", {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.4,
    fontFace: FONTS.HEADER,
    fontSize: 18,
    color: COLORS.GOLD,
    bold: true
  });

  slide.addText([
    { text: "Real-time fee status: ", options: { bold: true, color: COLORS.INK } },
    { text: "Instantly see outstanding balances, paid items, and overall school revenue summary cards.\n\n", options: { color: COLORS.MUTED } },
    { text: "Direct online settlement: ", options: { bold: true, color: COLORS.INK } },
    { text: "Parents pay securely via Paystack. Settle funds directly into your school's designated bank account.\n\n", options: { color: COLORS.MUTED } },
    { text: "Automated invoicing: ", options: { bold: true, color: COLORS.INK } },
    { text: "Generate receipts and invoices automatically. Completely eliminate manual bank alert verification.", options: { color: COLORS.MUTED } }
  ], {
    x: 0.6,
    y: 1.9,
    w: 4.2,
    h: 3.2,
    fontFace: FONTS.BODY,
    fontSize: 12,
    lineSpacing: 18
  });

  // Right Column: Mockup Image
  slide.addImage({
    path: IMAGES.MOCKUP,
    x: 5.2,
    y: 1.1,
    w: 4.2,
    h: 3.8,
    sizing: { type: "contain" }
  });

  slide.addNotes("Voiceover:\n\"As a school owner, this is one of the biggest benefits. You can see who has paid, who is owing, and what the outstanding balance is — at any moment. No waiting for someone to manually compile it. Parents can pay directly through the portal. Funds settle into your school's own bank account through Paystack. No middleman holding your money.\"\n\nTake 6: 35 seconds.");
}

// ==========================================
// SLIDE 7: TAKE 07 — Parent Portal (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("PORTALS & COMMUNICATION", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("The Parent Portal", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // Left Column Bullet Info
  slide.addText("What parents see on their phone.", {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.4,
    fontFace: FONTS.HEADER,
    fontSize: 18,
    color: COLORS.GOLD,
    bold: true
  });

  slide.addText([
    { text: "Full visibility: ", options: { bold: true, color: COLORS.INK } },
    { text: "Parents log in on their mobile browsers to view their child's grades, exam reports, and subject ranks.\n\n", options: { color: COLORS.MUTED } },
    { text: "Transparent billing: ", options: { bold: true, color: COLORS.INK } },
    { text: "Check detailed invoices, track fee receipts, and see outstanding balances without calling the school.\n\n", options: { color: COLORS.MUTED } },
    { text: "Absolute control: ", options: { bold: true, color: COLORS.INK } },
    { text: "You control exactly what information is published and when parents see it. Drastically reduce office inquiries.", options: { color: COLORS.MUTED } }
  ], {
    x: 0.6,
    y: 1.9,
    w: 4.2,
    h: 3.2,
    fontFace: FONTS.BODY,
    fontSize: 12,
    lineSpacing: 18
  });

  // Right Column: Devices Mockup (Representing mobile portal experience)
  slide.addImage({
    path: IMAGES.DEVICES,
    x: 5.2,
    y: 1.1,
    w: 4.2,
    h: 3.8,
    sizing: { type: "contain" }
  });

  slide.addNotes("Voiceover:\n\"Parents get their own portal. They can check results, view fee statements, and see school updates — without calling the school. You stay in control of what's published and when. Parents see what matters. You reduce the interruptions.\"\n\nTake 7: 25 seconds.");
}

// ==========================================
// SLIDE 8: TAKE 08 — Teacher Workspace (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("STAFF TOOLS", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("Teacher Workspace", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // Left Column Bullet Info
  slide.addText("Teachers get their own workspace.", {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.4,
    fontFace: FONTS.HEADER,
    fontSize: 18,
    color: COLORS.GOLD,
    bold: true
  });

  slide.addText([
    { text: "Streamlined planning: ", options: { bold: true, color: COLORS.INK } },
    { text: "Create and structure lesson plans connected directly back to the school's classes and subjects.\n\n", options: { color: COLORS.MUTED } },
    { text: "Instant assessment sync: ", options: { bold: true, color: COLORS.INK } },
    { text: "Enter exam marks and continuous assessments directly. No duplicate paperwork, no lost spreadsheets.\n\n", options: { color: COLORS.MUTED } },
    { text: "Draft assistance: ", options: { bold: true, color: COLORS.INK } },
    { text: "Built-in smart drafting helper helps teachers structure educational outlines and lesson material faster.", options: { color: COLORS.MUTED } }
  ], {
    x: 0.6,
    y: 1.9,
    w: 4.2,
    h: 3.2,
    fontFace: FONTS.BODY,
    fontSize: 12,
    lineSpacing: 18
  });

  // Right Column: A beautifully styled mock dashboard panel card inside the slide
  const rx = 5.2;
  const ry = 1.2;
  const rw = 4.2;
  const rh = 3.6;

  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: rx,
    y: ry,
    w: rw,
    h: rh,
    fill: { color: COLORS.WHITE },
    line: { color: COLORS.BORDER, width: 1 },
    rectRadius: 0.05
  });

  // Panel Title
  slide.addText("Teacher Workspace Portal", {
    x: rx + 0.3,
    y: ry + 0.3,
    w: rw - 0.6,
    h: 0.35,
    fontFace: FONTS.HEADER,
    fontSize: 14,
    color: COLORS.INK,
    bold: true
  });

  // Divider
  slide.addShape(pres.shapes.LINE, {
    x: rx + 0.3,
    y: ry + 0.75,
    w: rw - 0.6,
    h: 0,
    line: { color: COLORS.BORDER, width: 1 }
  });

  // Mock list items inside card
  const checklist = [
    { title: "Lesson Plan Creator", desc: "Connected directly to classes and subjects" },
    { title: "Direct Score Grid Entry", desc: "No offline files, scores sync with admin instantly" },
    { title: "Digital Class Register", desc: "Track attendance and sibling records" },
    { title: "Smart Draft Assist", desc: "Write comprehensive lecture outlines faster" }
  ];

  checklist.forEach((item, idx) => {
    const itemY = ry + 0.95 + idx * 0.6;

    // Small Spruce green circle check icon
    slide.addShape(pres.shapes.OVAL, {
      x: rx + 0.3,
      y: itemY + 0.05,
      w: 0.22,
      h: 0.22,
      fill: { color: COLORS.SPRUCE }
    });

    slide.addText("✓", {
      x: rx + 0.3,
      y: itemY + 0.05,
      w: 0.22,
      h: 0.22,
      fontFace: FONTS.BODY,
      fontSize: 8,
      color: COLORS.PAPER,
      bold: true,
      align: "center",
      valign: "middle"
    });

    slide.addText(item.title, {
      x: rx + 0.65,
      y: itemY,
      w: rw - 1.0,
      h: 0.25,
      fontFace: FONTS.BODY,
      fontSize: 11,
      color: COLORS.INK,
      bold: true
    });

    slide.addText(item.desc, {
      x: rx + 0.65,
      y: itemY + 0.22,
      w: rw - 1.0,
      h: 0.2,
      fontFace: FONTS.BODY,
      fontSize: 9,
      color: COLORS.MUTED
    });
  });

  slide.addNotes("Voiceover:\n\"Teachers also have a dedicated workspace. Lesson plans, assessments, and results entry — all connected back to the school system instead of living in random notebooks and WhatsApp group chats.\"\n\nTake 8: 20 seconds.");
}

// ==========================================
// SLIDE 9: TAKE 09 — School Website (Light Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.PAPER };

  // Watermark
  slide.addText("PUBLIC PRESENCE", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("Generated School Website", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // Left Column Bullet Info
  slide.addText("Professional presence, zero effort.", {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.4,
    fontFace: FONTS.HEADER,
    fontSize: 18,
    color: COLORS.GOLD,
    bold: true
  });

  slide.addText([
    { text: "Synchronized with database: ", options: { bold: true, color: COLORS.INK } },
    { text: "Your website synchronizes directly with your admin data. Updates in admin terms or calendar items show up instantly.\n\n", options: { color: COLORS.MUTED } },
    { text: "Online admissions: ", options: { bold: true, color: COLORS.INK } },
    { text: "Prospective parents can apply directly on your website. Roster details flow automatically into your admin dashboard.\n\n", options: { color: COLORS.MUTED } },
    { text: "Branded modern aesthetic: ", options: { bold: true, color: COLORS.INK } },
    { text: "A sleek, stunning layout custom-tailored to showcase your school's best image across all mobile and desktop browsers.", options: { color: COLORS.MUTED } }
  ], {
    x: 0.6,
    y: 1.9,
    w: 4.2,
    h: 3.2,
    fontFace: FONTS.BODY,
    fontSize: 12,
    lineSpacing: 18
  });

  // Right Column: Dashboard Screenshot
  slide.addImage({
    path: IMAGES.DASHBOARD,
    x: 5.2,
    y: 1.1,
    w: 4.2,
    h: 3.8,
    sizing: { type: "contain" }
  });

  slide.addNotes("Voiceover:\n\"If you want a professional school website, the system can generate one that pulls directly from your admin data. Admissions, events, school information — all managed from one place.\"\n\nTake 9: 10 seconds.");
}

// ==========================================
// SLIDE 10: TAKE 10 — Onboarding & Support (Light Slide with Gold Border)
// ==========================================
{
  const slide = pres.addSlide();
  // Set background color
  slide.background = { color: COLORS.PAPER };

  // Add thin gold border around the slide edges (0.2" margin)
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.2,
    y: 0.2,
    w: 9.6,
    h: 5.225,
    fill: { color: COLORS.PAPER, transparency: 100 }, // transparent fill to let background show through
    line: { color: COLORS.GOLD, width: 1.5 }
  });

  // Watermark
  slide.addText("FULL IMPLEMENTATION", {
    x: 0.6,
    y: 0.4,
    w: 3.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 10,
    color: COLORS.GOLD,
    bold: true,
    charSpacing: 2
  });

  // Section Header
  slide.addText("Onboarding & Support", {
    x: 0.6,
    y: 0.6,
    w: 6.0,
    h: 0.6,
    fontFace: FONTS.HEADER,
    fontSize: 24,
    color: COLORS.INK,
    bold: true
  });

  // Three Onboarding Cards
  const cards = [
    {
      title: "School Setup",
      body: "We handle the full setup: importing your student rosters, staff lists, subjects, billing codes, and grading systems."
    },
    {
      title: "Staff Training",
      body: "We run structured, hands-on training sessions for your administrators and teachers to ensure seamless platform adoption."
    },
    {
      title: "Ongoing Support",
      body: "Dedicated account manager and reliable post-launch assistance. We are with your school every single day of the term."
    }
  ];

  const cardW = 2.7;
  const cardH = 3.3;
  const startX = 0.6;
  const gap = 0.35;

  cards.forEach((card, idx) => {
    const x = startX + idx * (cardW + gap);
    const y = 1.5;

    // Card base
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x,
      y,
      w: cardW,
      h: cardH,
      fill: { color: COLORS.WHITE },
      line: { color: COLORS.BORDER, width: 1 },
      rectRadius: 0.05
    });

    // Checkmark Oval
    slide.addShape(pres.shapes.OVAL, {
      x: x + (cardW - 0.45) / 2,
      y: y + 0.3,
      w: 0.45,
      h: 0.45,
      fill: { color: COLORS.SPRUCE }
    });

    // Checkmark character
    slide.addText("✓", {
      x: x + (cardW - 0.45) / 2,
      y: y + 0.3,
      w: 0.45,
      h: 0.45,
      fontFace: FONTS.BODY,
      fontSize: 14,
      color: COLORS.PAPER,
      bold: true,
      align: "center",
      valign: "middle"
    });

    // Card Title
    slide.addText(card.title, {
      x: x + 0.1,
      y: y + 0.9,
      w: cardW - 0.2,
      h: 0.4,
      fontFace: FONTS.HEADER,
      fontSize: 16,
      color: COLORS.INK,
      bold: true,
      align: "center"
    });

    // Card Body
    slide.addText(card.body, {
      x: x + 0.15,
      y: y + 1.4,
      w: cardW - 0.3,
      h: 1.7,
      fontFace: FONTS.BODY,
      fontSize: 11,
      color: COLORS.MUTED,
      align: "center",
      lineSpacing: 16
    });
  });

  slide.addNotes("Voiceover:\n\"We don't just give you login details and disappear. We handle the full setup — classes, subjects, grading, fees, user accounts — and train your staff. With ongoing support after launch.\"\n\nTake 10: 8 seconds.");
}

// ==========================================
// SLIDE 11: TAKE 11 — Closing & CTA (Dark Slide)
// ==========================================
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.INK };

  // Monogram Logo centered in top half
  slide.addImage({
    path: IMAGES.LOGO,
    x: 3.9,
    y: 0.6,
    w: 2.2,
    h: 2.2,
    sizing: { type: "contain" }
  });

  // Call to Action
  slide.addText("Run your school with absolute clarity.", {
    x: 0.5,
    y: 3.0,
    w: 9.0,
    h: 0.5,
    fontFace: FONTS.HEADER,
    fontSize: 28,
    color: COLORS.PAPER,
    bold: true,
    align: "center"
  });

  slide.addText("BOOK YOUR PERSONALIZED DEMO", {
    x: 0.5,
    y: 3.7,
    w: 9.0,
    h: 0.4,
    fontFace: FONTS.BODY,
    fontSize: 13,
    color: COLORS.GOLD,
    bold: true,
    align: "center",
    charSpacing: 3
  });

  slide.addText("Let's map Melo School OS to your actual classes, subjects, grading, and fee setup.", {
    x: 0.5,
    y: 4.1,
    w: 9.0,
    h: 0.3,
    fontFace: FONTS.BODY,
    fontSize: 11,
    color: COLORS.PAPER,
    align: "center",
    opacity: 0.8
  });

  // Contact detail block
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 3.2,
    y: 4.6,
    w: 3.6,
    h: 0.5,
    fill: { color: COLORS.SPRUCE },
    rectRadius: 0.05
  });

  slide.addText("WhatsApp: +234 815 265 7887", {
    x: 3.2,
    y: 4.6,
    w: 3.6,
    h: 0.5,
    fontFace: FONTS.BODY,
    fontSize: 13,
    color: COLORS.PAPER,
    bold: true,
    align: "center",
    valign: "middle"
  });

  slide.addNotes("Voiceover:\n\"Melo School OS. Run your school with absolute clarity.\n\nLet us walk you through the system with your actual school structure — your classes, your grading, your fee setup. Book a personalized demo. The number is on screen, or just send a WhatsApp message.\"\n\nTake 11: 15 seconds.");
}

// ==========================================
// Write PPTX File
// ==========================================
const outputFilePath = path.join(IMG_DIR, "Melo-School-OS-Presentation.pptx");
pres.writeFile({ fileName: outputFilePath })
  .then(() => {
    console.log(`PowerPoint generated successfully at:\n${outputFilePath}`);
  })
  .catch(err => {
    console.error("Error creating PowerPoint presentation:", err);
  });
