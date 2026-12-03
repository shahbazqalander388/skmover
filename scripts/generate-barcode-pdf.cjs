const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const sharp = require('sharp');
const { execSync } = require('child_process');

async function generateAll() {
  const websiteUrl = 'https://www.skmovers.business/';
  const projectRoot = path.resolve(__dirname, '..');
  const publicDir = path.join(projectRoot, 'public');
  const scriptsDir = path.join(projectRoot, 'scripts');

  console.log('Generating QR Codes and Barcodes for:', websiteUrl);

  // 1. Generate Clean QR Code (PNG & SVG)
  const qrCleanPngPath = path.join(publicDir, 'skmovers-qr-code.png');
  const qrSvgPath = path.join(publicDir, 'skmovers-qr-code.svg');

  await QRCode.toFile(qrCleanPngPath, websiteUrl, {
    width: 1200,
    margin: 2,
    color: { dark: '#0F172A', light: '#FFFFFF' },
    errorCorrectionLevel: 'H'
  });

  const qrSvgString = await QRCode.toString(websiteUrl, {
    type: 'svg',
    margin: 1,
    color: { dark: '#0F172A', light: '#FFFFFF' },
    errorCorrectionLevel: 'H'
  });
  fs.writeFileSync(qrSvgPath, qrSvgString, 'utf8');

  // 2. Generate Branded QR Code with Center Logo
  const qrBrandedPngPath = path.join(publicDir, 'skmovers-qr-branded.png');
  const logoIconPath = path.join(publicDir, 'logo-icon.png');
  
  const qrBaseBuffer = await QRCode.toBuffer(websiteUrl, {
    width: 1200,
    margin: 2,
    color: { dark: '#0F172A', light: '#FFFFFF' },
    errorCorrectionLevel: 'H'
  });

  const badgeSize = 270;
  const iconSize = 190;
  
  const badgeSvg = `
    <svg width="${badgeSize}" height="${badgeSize}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="badgeShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.15" />
        </filter>
      </defs>
      <rect x="5" y="5" width="${badgeSize - 10}" height="${badgeSize - 10}" rx="42" fill="#FFFFFF" stroke="#2563EB" stroke-width="6" filter="url(#badgeShadow)" />
    </svg>
  `;

  const iconBuffer = await sharp(logoIconPath).resize(iconSize, iconSize).toBuffer();
  const badgeBuffer = await sharp(Buffer.from(badgeSvg))
    .composite([{ input: iconBuffer, gravity: 'center' }])
    .toBuffer();

  await sharp(qrBaseBuffer)
    .composite([{ input: badgeBuffer, gravity: 'center' }])
    .png()
    .toFile(qrBrandedPngPath);

  console.log('Branded QR code created successfully at:', qrBrandedPngPath);

  // Copy branded QR to root as well for easy access
  fs.copyFileSync(qrBrandedPngPath, path.join(projectRoot, 'skmovers-qr-code.png'));

  // 3. Generate 1D Barcode SVG via pure Code 128 generator or embedded JsBarcode
  const jsbarcodeBrowserPath = path.join(projectRoot, 'node_modules', 'jsbarcode', 'dist', 'JsBarcode.all.min.js');
  const jsbarcodeContent = fs.readFileSync(jsbarcodeBrowserPath, 'utf8');

  // Also read Logo SVG
  const logoSvgPath = path.join(publicDir, 'logo.svg');
  const logoSvgContent = fs.readFileSync(logoSvgPath, 'utf8');

  // Branded QR base64
  const qrBase64 = fs.readFileSync(qrBrandedPngPath).toString('base64');
  const qrDataUrl = `data:image/png;base64,${qrBase64}`;

  // Build HTML for 2-page PDF
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SK Movers - Official Website Barcode & QR Code Presentation</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #FFFFFF;
      color: #0F172A;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .page {
      width: 210mm;
      height: 297mm;
      max-height: 297mm;
      page-break-after: always;
      position: relative;
      background: #F8FAFC;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }

    /* Gradient Top Bars */
    .top-gradient-bar {
      height: 12px;
      width: 100%;
      background: linear-gradient(90deg, #1E40AF 0%, #3B82F6 35%, #22C55E 70%, #16A34A 100%);
    }

    .content-wrap {
      padding: 24px 36px 18px 36px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    /* Header */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 14px;
      border-bottom: 2px solid #E2E8F0;
    }
    .logo-box {
      width: 270px;
    }
    .logo-box svg {
      width: 100%;
      height: auto;
      display: block;
    }
    .header-info {
      text-align: right;
    }
    .official-badge {
      display: inline-block;
      background: #EFF6FF;
      color: #1D4ED8;
      border: 1px solid #BFDBFE;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 5px 14px;
      border-radius: 20px;
      margin-bottom: 4px;
    }
    .header-sub {
      font-size: 13px;
      color: #64748B;
      font-weight: 600;
    }

    /* Hero Section */
    .hero {
      text-align: center;
      margin: 12px 0 10px 0;
    }
    .hero-title {
      font-size: 26px;
      font-weight: 900;
      color: #0F172A;
      letter-spacing: -0.5px;
      margin-bottom: 3px;
    }
    .hero-title span {
      color: #1D4ED8;
    }
    .hero-ar {
      font-size: 18px;
      font-weight: 700;
      color: #16A34A;
      direction: rtl;
      margin-bottom: 2px;
    }
    .hero-ur {
      font-size: 14px;
      font-weight: 600;
      color: #475569;
      direction: rtl;
      margin-bottom: 4px;
    }
    .hero-desc {
      font-size: 12px;
      color: #64748B;
      max-width: 580px;
      margin: 0 auto;
      line-height: 1.4;
    }

    /* Codes Card */
    .codes-card {
      background: #FFFFFF;
      border-radius: 20px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03);
      border: 1px solid #E2E8F0;
      padding: 20px 28px 16px 28px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .qr-container {
      position: relative;
      background: #FFFFFF;
      padding: 14px;
      border-radius: 20px;
      box-shadow: 0 4px 16px rgba(37, 99, 235, 0.08);
      border: 2px dashed #93C5FD;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .qr-img {
      width: 200px;
      height: 200px;
      display: block;
      border-radius: 10px;
    }
    .scan-badge {
      margin-top: 8px;
      background: #1D4ED8;
      color: #FFFFFF;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.8px;
      padding: 4px 14px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .scan-badge svg {
      width: 13px;
      height: 13px;
      fill: currentColor;
    }

    .url-section {
      margin-top: 14px;
      text-align: center;
    }
    .url-hint {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #64748B;
      font-weight: 700;
      margin-bottom: 2px;
    }
    .url-box {
      font-size: 17px;
      font-weight: 800;
      color: #1D4ED8;
      text-decoration: none;
      letter-spacing: 0.5px;
      display: inline-block;
      padding: 4px 18px;
      background: #EFF6FF;
      border-radius: 8px;
      border: 1px solid #BFDBFE;
    }

    /* Barcode Section */
    .barcode-container {
      margin-top: 14px;
      width: 100%;
      border-top: 1px solid #F1F5F9;
      padding-top: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .barcode-title {
      font-size: 10px;
      font-weight: 800;
      color: #64748B;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    #barcode-page1 {
      max-width: 420px;
      height: 52px;
    }

    /* Services Grid */
    .services-header {
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #1D4ED8;
      text-align: center;
      margin: 14px 0 8px 0;
    }
    .services-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .service-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 10px 8px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .service-ico {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: #EFF6FF;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      margin-bottom: 4px;
    }
    .service-title-en {
      font-size: 11px;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 2px;
    }
    .service-title-ar {
      font-size: 10px;
      color: #16A34A;
      font-weight: 700;
      direction: rtl;
    }

    /* Footer Card */
    .footer-bar {
      margin-top: 12px;
      background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      border-radius: 14px;
      color: #FFFFFF;
      padding: 14px 22px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .contact-unit {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .contact-circle {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(34, 197, 94, 0.2);
      border: 1px solid rgba(34, 197, 94, 0.4);
      color: #4ADE80;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
    }
    .contact-sub {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #94A3B8;
      font-weight: 700;
    }
    .contact-main {
      font-size: 13px;
      font-weight: 800;
      color: #FFFFFF;
      letter-spacing: 0.4px;
    }
    .location-pill {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
      color: #F8FAFC;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .bottom-copyright {
      text-align: center;
      font-size: 10px;
      color: #94A3B8;
      margin-top: 8px;
    }

    /* PAGE 2 STYLES: PRINTABLE DISPLAY CARDS */
    .page2-header {
      text-align: center;
      padding-bottom: 12px;
      border-bottom: 2px dashed #CBD5E1;
      margin-bottom: 16px;
    }
    .page2-header h2 {
      font-size: 20px;
      font-weight: 800;
      color: #0F172A;
    }
    .page2-header p {
      font-size: 12px;
      color: #64748B;
    }

    .cards-layout {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
      justify-content: space-around;
    }

    /* Card 1: Horizontal Counter Card */
    .counter-card {
      background: #FFFFFF;
      border: 2px dashed #94A3B8;
      border-radius: 16px;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      gap: 24px;
      position: relative;
    }
    .cut-line-tag {
      position: absolute;
      top: -10px;
      right: 20px;
      background: #F1F5F9;
      border: 1px solid #CBD5E1;
      color: #64748B;
      font-size: 9px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .counter-qr {
      width: 140px;
      height: 140px;
      border-radius: 10px;
      border: 1px solid #E2E8F0;
      padding: 6px;
      background: #FFFFFF;
    }
    .counter-info {
      flex: 1;
    }
    .counter-badge {
      display: inline-block;
      background: #EFF6FF;
      color: #1D4ED8;
      font-size: 10px;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 12px;
      margin-bottom: 6px;
    }
    .counter-title {
      font-size: 18px;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 2px;
    }
    .counter-ar {
      font-size: 14px;
      font-weight: 700;
      color: #16A34A;
      direction: rtl;
      margin-bottom: 4px;
    }
    .counter-desc {
      font-size: 11px;
      color: #64748B;
      line-height: 1.4;
      margin-bottom: 10px;
    }
    .counter-links {
      display: flex;
      gap: 14px;
      align-items: center;
    }
    .counter-web {
      font-size: 12px;
      font-weight: 800;
      color: #1D4ED8;
    }
    .counter-phone {
      font-size: 12px;
      font-weight: 800;
      color: #16A34A;
    }

    /* Card 2: 2 Column Grid for Small Cards / Badges */
    .small-cards-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .sticker-card {
      background: #FFFFFF;
      border: 2px dashed #94A3B8;
      border-radius: 16px;
      padding: 18px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }
    .sticker-qr {
      width: 120px;
      height: 120px;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      margin: 8px 0;
      padding: 4px;
    }
    .sticker-title {
      font-size: 14px;
      font-weight: 800;
      color: #0F172A;
    }
    .sticker-ar {
      font-size: 12px;
      font-weight: 700;
      color: #16A34A;
      direction: rtl;
    }
    .sticker-url {
      font-size: 11px;
      font-weight: 700;
      color: #1D4ED8;
      margin-top: 4px;
    }
    .sticker-barcode {
      width: 100%;
      margin-top: 6px;
      display: flex;
      justify-content: center;
    }
  </style>
</head>
<body>

  <!-- PAGE 1: OFFICIAL CORPORATE FLYER & PRESENTATION SHEET -->
  <div class="page">
    <div class="top-gradient-bar"></div>

    <div class="content-wrap">
      <!-- Header -->
      <div class="header">
        <div class="logo-box">
          ${logoSvgContent}
        </div>
        <div class="header-info">
          <div class="official-badge">Official Scan Card</div>
          <div class="header-sub">Riyadh, Saudi Arabia &bull; نقل عفش بالرياض</div>
        </div>
      </div>

      <!-- Hero Title -->
      <div class="hero">
        <h1 class="hero-title">Connect With <span>SK Movers</span> Online</h1>
        <div class="hero-ar">امسح الرمز لزيارة موقعنا الإلكتروني والطلب الفوري</div>
        <div class="hero-ur">ویب سائٹ وزٹ کرنے اور فوری بکنگ کے لیے کیمرے سے اسکین کریں</div>
        <p class="hero-desc">Scan the QR code with your mobile camera or barcode scanner to browse our services, get instant transparent quotes, and book licensed moving trucks 24/7 across Riyadh.</p>
      </div>

      <!-- Main QR & Barcode Card -->
      <div class="codes-card">
        <!-- 2D Barcode (QR Code) with Scan Badge -->
        <div class="qr-container">
          <img class="qr-img" src="${qrDataUrl}" alt="SK Movers Website QR Code" />
          <div class="scan-badge">
            <svg viewBox="0 0 24 24"><path d="M4 4h4v2H6v2H4V4zm16 0h-4v2h2v2h2V4zM4 20h4v-2H6v-2H4v4zm16 0h-4v-2h2v-2h2v4zM9 9h6v6H9V9z"/></svg>
            SCAN WITH PHONE CAMERA
          </div>
        </div>

        <!-- Direct Website Link -->
        <div class="url-section">
          <div class="url-hint">Direct Official Website Link</div>
          <a class="url-box" href="${websiteUrl}" target="_blank">https://www.skmovers.business/</a>
        </div>

        <!-- 1D Linear Barcode (Code 128) -->
        <div class="barcode-container">
          <div class="barcode-title">1D Linear Barcode (Code 128)</div>
          <svg id="barcode-page1"></svg>
        </div>
      </div>

      <!-- Key Services Grid -->
      <div>
        <div class="services-header">Our Core Services in Riyadh &bull; خدماتنا في الرياض</div>
        <div class="services-grid">
          <div class="service-card">
            <div class="service-ico">🏠</div>
            <div class="service-title-en">House Shifting</div>
            <div class="service-title-ar">نقل عفش منازل</div>
          </div>
          <div class="service-card">
            <div class="service-ico">📦</div>
            <div class="service-title-en">Packing & Wrap</div>
            <div class="service-title-ar">تغليف احترافي</div>
          </div>
          <div class="service-card">
            <div class="service-ico">🔧</div>
            <div class="service-title-en">Dismantle & Fix</div>
            <div class="service-title-ar">فك وتركيب أثاث</div>
          </div>
          <div class="service-card">
            <div class="service-ico">🚚</div>
            <div class="service-title-en">Safe Transport</div>
            <div class="service-title-ar">دينا نقل مجهزة</div>
          </div>
        </div>
      </div>

      <!-- Footer Contact Bar -->
      <div class="footer-bar">
        <div class="contact-unit">
          <div class="contact-circle">📞</div>
          <div>
            <div class="contact-sub">Call & WhatsApp (24/7)</div>
            <div class="contact-main">+966 54 746 9226</div>
          </div>
        </div>

        <div class="contact-unit">
          <div class="contact-circle">✉️</div>
          <div>
            <div class="contact-sub">Email Support</div>
            <div class="contact-main">skmovers41@gmail.com</div>
          </div>
        </div>

        <div class="location-pill">
          <span>📍</span> Riyadh, Saudi Arabia
        </div>
      </div>

      <div class="bottom-copyright">
        &copy; ${new Date().getFullYear()} SK Movers. All rights reserved. &bull; Official Barcode & QR Share Card &bull; www.skmovers.business
      </div>
    </div>
  </div>

  <!-- PAGE 2: PRINTABLE COUNTER STAND & STICKER CUTOUT CARDS -->
  <div class="page">
    <div class="top-gradient-bar"></div>

    <div class="content-wrap">
      <div class="page2-header">
        <h2>Printable Display & Sticker Cards</h2>
        <p>Cut along the dashed lines to use as counter display stands, truck decals, or receipt badges.</p>
      </div>

      <div class="cards-layout">
        <!-- Counter Tent / Display Stand Card -->
        <div class="counter-card">
          <div class="cut-line-tag">✂️ Cut Along Border &bull; Counter Stand</div>
          <img class="counter-qr" src="${qrDataUrl}" alt="QR" />
          <div class="counter-info">
            <div class="counter-badge">SK MOVERS RIYADH</div>
            <div class="counter-title">Scan To Book House Shifting Online</div>
            <div class="counter-ar">امسح الرمز لطلب نقل العفش فورياً عبر الموقع</div>
            <div class="counter-desc">Fast, safe and professional moving and packing services in Riyadh. Open your mobile camera and scan the QR code to connect.</div>
            <div class="counter-links">
              <span class="counter-web">🌐 www.skmovers.business</span>
              <span class="counter-phone">📱 +966 54 746 9226</span>
            </div>
          </div>
        </div>

        <!-- Two Smaller Cutout Sticker Cards -->
        <div class="small-cards-row">
          <!-- Small Card A -->
          <div class="sticker-card">
            <div class="cut-line-tag">✂️ Truck / Window Sticker</div>
            <div class="sticker-title">SK Movers</div>
            <div class="sticker-ar">نقل عفش بالرياض</div>
            <img class="sticker-qr" src="${qrDataUrl}" alt="QR" />
            <div class="sticker-url">www.skmovers.business</div>
            <div class="sticker-barcode">
              <svg id="barcode-sticker-1"></svg>
            </div>
          </div>

          <!-- Small Card B -->
          <div class="sticker-card">
            <div class="cut-line-tag">✂️ Receipt / Invoice Badge</div>
            <div class="sticker-title">Visit Our Portal</div>
            <div class="sticker-ar">خدمة 24 ساعة &bull; الرياض</div>
            <img class="sticker-qr" src="${qrDataUrl}" alt="QR" />
            <div class="sticker-url">Call/WA: +966 54 746 9226</div>
            <div class="sticker-barcode">
              <svg id="barcode-sticker-2"></svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="footer-bar">
        <div class="contact-unit">
          <div class="contact-circle">🌐</div>
          <div>
            <div class="contact-sub">Official Domain</div>
            <div class="contact-main">https://www.skmovers.business/</div>
          </div>
        </div>
        <div class="location-pill">
          <span>🚚</span> 24/7 Shifting Across Riyadh
        </div>
      </div>

      <div class="bottom-copyright">
        SK Movers Riyadh &bull; Ready-to-print marketing kit &bull; www.skmovers.business
      </div>
    </div>
  </div>

  <!-- Inline JsBarcode Script -->
  <script>
    ${jsbarcodeContent}

    // Page 1 Main Barcode
    JsBarcode("#barcode-page1", "https://www.skmovers.business/", {
      format: "CODE128",
      lineColor: "#0F172A",
      width: 1.8,
      height: 44,
      displayValue: true,
      fontSize: 12,
      font: "system-ui, -apple-system, sans-serif",
      fontOptions: "600",
      textMargin: 3,
      margin: 4
    });

    // Page 2 Small Barcodes
    JsBarcode("#barcode-sticker-1", "SKMOVERS-WEB", {
      format: "CODE128",
      lineColor: "#0F172A",
      width: 1.5,
      height: 32,
      displayValue: true,
      fontSize: 10,
      margin: 2
    });

    JsBarcode("#barcode-sticker-2", "RIYADH-0547469226", {
      format: "CODE128",
      lineColor: "#0F172A",
      width: 1.5,
      height: 32,
      displayValue: true,
      fontSize: 10,
      margin: 2
    });
  </script>
</body>
</html>`;

  const htmlPath = path.join(scriptsDir, 'barcode-flyer.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');

  // 4. Generate PDFs via Edge Headless
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const outPdfRoot = path.join(projectRoot, 'SK_Movers_Website_Barcode.pdf');
  const outPdfPublic = path.join(publicDir, 'SK_Movers_Website_Barcode.pdf');
  const outFlyerPdfRoot = path.join(projectRoot, 'SK_Movers_Website_Barcode_Flyer.pdf');
  const outFlyerPdfPublic = path.join(publicDir, 'SK_Movers_Website_Barcode_Flyer.pdf');
  const outScreenshotP1 = path.join(scriptsDir, 'barcode-page1-preview.png');

  console.log('Rendering 2-Page PDF via Microsoft Edge...');
  const htmlUrl = 'file:///' + htmlPath.replace(/\\/g, '/');

  // Command to export complete PDF
  const pdfCmd = '"' + edgePath + '" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="' + outPdfRoot + '" "' + htmlUrl + '"';
  execSync(pdfCmd, { stdio: 'inherit' });

  if (fs.existsSync(outPdfRoot)) {
    fs.copyFileSync(outPdfRoot, outPdfPublic);
    console.log('2-Page PDF successfully created at:', outPdfRoot);
  }

  // Create single page flyer HTML & PDF
  const singleHtmlContent = htmlContent.replace(/<!-- PAGE 2:[\s\S]*?<\/body>/, '</body>');
  const singleHtmlPath = path.join(scriptsDir, 'barcode-flyer-single.html');
  fs.writeFileSync(singleHtmlPath, singleHtmlContent, 'utf8');

  console.log('Rendering 1-Page Flyer PDF via Microsoft Edge...');
  const singleHtmlUrl = 'file:///' + singleHtmlPath.replace(/\\/g, '/');
  const singlePdfCmd = '"' + edgePath + '" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="' + outFlyerPdfRoot + '" "' + singleHtmlUrl + '"';
  execSync(singlePdfCmd, { stdio: 'inherit' });

  if (fs.existsSync(outFlyerPdfRoot)) {
    fs.copyFileSync(outFlyerPdfRoot, outFlyerPdfPublic);
    console.log('Single-Page Flyer PDF successfully created at:', outFlyerPdfRoot);
  }

  // Also take screenshot of page 1 preview
  const screenCmdP1 = '"' + edgePath + '" --headless=new --disable-gpu --window-size=850,1200 --screenshot="' + outScreenshotP1 + '" "' + htmlUrl + '"';
  execSync(screenCmdP1, { stdio: 'inherit' });

  console.log('Finished generating all assets successfully!');
}

generateAll().catch(console.error);
