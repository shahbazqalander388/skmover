const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const sharp = require('sharp');
const { execSync } = require('child_process');

const REVIEW_URL = 'https://www.skmovers.business/reviews';

async function generateReviewsBarcodeAssets() {
  const projectRoot = path.resolve(__dirname, '..');
  const publicDir = path.join(projectRoot, 'public');
  const scriptsDir = path.join(projectRoot, 'scripts');

  console.log('Generating Reviews QR Code and Barcodes for:', REVIEW_URL);

  // 1. Clean QR Code (PNG & SVG)
  const qrCleanPngPath = path.join(publicDir, 'skmovers-reviews-qr-clean.png');
  const qrSvgPath = path.join(publicDir, 'skmovers-reviews-qr-code.svg');

  await QRCode.toFile(qrCleanPngPath, REVIEW_URL, {
    width: 1200,
    margin: 2,
    color: { dark: '#0F172A', light: '#FFFFFF' },
    errorCorrectionLevel: 'H',
  });

  const qrSvgString = await QRCode.toString(REVIEW_URL, {
    type: 'svg',
    margin: 1,
    color: { dark: '#0F172A', light: '#FFFFFF' },
    errorCorrectionLevel: 'H',
  });
  fs.writeFileSync(qrSvgPath, qrSvgString, 'utf8');

  // 2. Branded QR Code with Center Logo Badge
  const qrBrandedPublicPath = path.join(publicDir, 'skmovers-reviews-qr-code.png');
  const qrBrandedRootPath = path.join(projectRoot, 'skmovers-reviews-qr-code.png');
  const logoIconPath = path.join(publicDir, 'logo-icon.png');

  const qrBaseBuffer = await QRCode.toBuffer(REVIEW_URL, {
    width: 1200,
    margin: 2,
    color: { dark: '#0F172A', light: '#FFFFFF' },
    errorCorrectionLevel: 'H',
  });

  const badgeSize = 250;
  const iconSize = 175;
  const badgeSvg = `
    <svg width="${badgeSize}" height="${badgeSize}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="badgeShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.16" />
        </filter>
      </defs>
      <rect x="6" y="6" width="${badgeSize - 12}" height="${badgeSize - 12}" rx="40" fill="#FFFFFF" stroke="#D97706" stroke-width="6" filter="url(#badgeShadow)" />
    </svg>
  `;

  const iconBuffer = await sharp(logoIconPath).resize(iconSize, iconSize).toBuffer();
  const badgeBuffer = await sharp(Buffer.from(badgeSvg))
    .composite([{ input: iconBuffer, gravity: 'center' }])
    .toBuffer();

  await sharp(qrBaseBuffer)
    .composite([{ input: badgeBuffer, gravity: 'center' }])
    .png()
    .toFile(qrBrandedPublicPath);

  fs.copyFileSync(qrBrandedPublicPath, qrBrandedRootPath);
  console.log('Branded Reviews QR PNG created at:', qrBrandedRootPath);

  // 3. Load JsBarcode & Brand Logo SVG
  const jsbarcodeBrowserPath = path.join(
    projectRoot,
    'node_modules',
    'jsbarcode',
    'dist',
    'JsBarcode.all.min.js'
  );
  const jsbarcodeContent = fs.readFileSync(jsbarcodeBrowserPath, 'utf8');
  const logoSvgContent = fs.readFileSync(path.join(publicDir, 'logo.svg'), 'utf8');
  const qrDataUrl = `data:image/png;base64,${fs.readFileSync(qrBrandedPublicPath).toString('base64')}`;

  // 4. Build Printable 2-Page HTML
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>SK Movers - Customer Reviews QR Code & Barcode</title>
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

    .top-gradient-bar {
      height: 12px;
      width: 100%;
      background: linear-gradient(90deg, #1E40AF 0%, #D97706 45%, #F59E0B 70%, #16A34A 100%);
    }

    .content-wrap {
      padding: 22px 36px 18px 36px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12px;
      border-bottom: 2px solid #E2E8F0;
    }
    .logo-box {
      width: 260px;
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
      background: #FFFBEB;
      color: #B45309;
      border: 1px solid #FDE68A;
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

    .hero {
      text-align: center;
      margin: 10px 0 8px 0;
    }
    .hero-stars {
      font-size: 20px;
      letter-spacing: 4px;
      color: #F59E0B;
      margin-bottom: 4px;
    }
    .hero-title {
      font-size: 26px;
      font-weight: 900;
      color: #0F172A;
      letter-spacing: -0.5px;
      margin-bottom: 4px;
    }
    .hero-title span {
      color: #B45309;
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
      margin-bottom: 5px;
    }
    .hero-desc {
      font-size: 12px;
      color: #64748B;
      max-width: 580px;
      margin: 0 auto;
      line-height: 1.4;
    }

    .codes-card {
      background: #FFFFFF;
      border-radius: 20px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03);
      border: 1px solid #E2E8F0;
      padding: 18px 28px 16px 28px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .qr-container {
      background: #FFFFFF;
      padding: 14px;
      border-radius: 20px;
      box-shadow: 0 4px 16px rgba(217, 119, 6, 0.12);
      border: 2px dashed #F59E0B;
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
      background: linear-gradient(135deg, #B45309 0%, #D97706 100%);
      color: #FFFFFF;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.8px;
      padding: 5px 16px;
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
      margin-top: 12px;
      text-align: center;
    }
    .url-hint {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #64748B;
      font-weight: 700;
      margin-bottom: 3px;
    }
    .url-box {
      font-size: 15px;
      font-weight: 800;
      color: #B45309;
      text-decoration: none;
      letter-spacing: 0.3px;
      display: inline-block;
      padding: 5px 16px;
      background: #FFFBEB;
      border-radius: 8px;
      border: 1px solid #FDE68A;
    }

    .barcode-container {
      margin-top: 12px;
      width: 100%;
      border-top: 1px solid #F1F5F9;
      padding-top: 10px;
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
      max-width: 100%;
      height: 54px;
    }

    .services-header {
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #B45309;
      text-align: center;
      margin: 12px 0 8px 0;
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
      background: #FFFBEB;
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

    .footer-bar {
      margin-top: 10px;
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
      background: rgba(245, 158, 11, 0.2);
      border: 1px solid rgba(245, 158, 11, 0.45);
      color: #FBBF24;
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
      margin-top: 6px;
    }

    /* PAGE 2 */
    .page2-header {
      text-align: center;
      padding-bottom: 12px;
      border-bottom: 2px dashed #CBD5E1;
      margin-bottom: 14px;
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
      width: 145px;
      height: 145px;
      border-radius: 10px;
      border: 1px solid #FDE68A;
      padding: 6px;
      background: #FFFFFF;
    }
    .counter-info {
      flex: 1;
    }
    .counter-badge {
      display: inline-block;
      background: #FFFBEB;
      color: #B45309;
      border: 1px solid #FDE68A;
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
      margin-bottom: 3px;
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
      flex-wrap: wrap;
    }
    .counter-web {
      font-size: 11.5px;
      font-weight: 800;
      color: #B45309;
    }
    .counter-phone {
      font-size: 11.5px;
      font-weight: 800;
      color: #16A34A;
    }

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
      width: 125px;
      height: 125px;
      border: 1px solid #FDE68A;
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
      font-size: 10.5px;
      font-weight: 700;
      color: #B45309;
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

  <!-- PAGE 1: CUSTOMER REVIEWS QR & BARCODE FLYER -->
  <div class="page">
    <div class="top-gradient-bar"></div>

    <div class="content-wrap">
      <div class="header">
        <div class="logo-box">
          ${logoSvgContent}
        </div>
        <div class="header-info">
          <div class="official-badge">Customer Review Scan Card</div>
          <div class="header-sub">Riyadh, Saudi Arabia &bull; تقييم العملاء</div>
        </div>
      </div>

      <div class="hero">
        <div class="hero-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <h1 class="hero-title">Rate &amp; Review <span>SK Movers</span></h1>
        <div class="hero-ar">امسح الرمز لمشاركة تجربتك وتقييم خدماتنا</div>
        <div class="hero-ur">اپنا تجربہ شیئر کریں اور ریویو دینے کے لیے کیمرے سے اسکین کریں</div>
        <p class="hero-desc">Thank you for choosing SK Movers! Scan the QR code or barcode below with your phone camera to submit a quick review and help customers across Riyadh &amp; Saudi Arabia.</p>
      </div>

      <div class="codes-card">
        <div class="qr-container">
          <img class="qr-img" src="${qrDataUrl}" alt="SK Movers Customer Reviews QR Code" />
          <div class="scan-badge">
            <svg viewBox="0 0 24 24"><path d="M4 4h4v2H6v2H4V4zm16 0h-4v2h2v2h2V4zM4 20h4v-2H6v-2H4v4zm16 0h-4v-2h2v-2h2v4zM9 9h6v6H9V9z"/></svg>
            SCAN TO LEAVE A REVIEW
          </div>
        </div>

        <div class="url-section">
          <div class="url-hint">Direct Customer Reviews Link</div>
          <a class="url-box" href="${REVIEW_URL}" target="_blank">${REVIEW_URL}</a>
        </div>

        <div class="barcode-container">
          <div class="barcode-title">1D Linear Barcode (Code 128)</div>
          <svg id="barcode-page1"></svg>
        </div>
      </div>

      <div>
        <div class="services-header">Why Your Feedback Matters &bull; رأيك يهمنا</div>
        <div class="services-grid">
          <div class="service-card">
            <div class="service-ico">&#11088;</div>
            <div class="service-title-en">Rate 1–5 Stars</div>
            <div class="service-title-ar">تقييم بالنجوم</div>
          </div>
          <div class="service-card">
            <div class="service-ico">&#9889;</div>
            <div class="service-title-en">Takes 30 Seconds</div>
            <div class="service-title-ar">سريع وسهل</div>
          </div>
          <div class="service-card">
            <div class="service-ico">&#128274;</div>
            <div class="service-title-en">Email Kept Private</div>
            <div class="service-title-ar">خصوصية تامة</div>
          </div>
          <div class="service-card">
            <div class="service-ico">&#128172;</div>
            <div class="service-title-en">Verified Feedback</div>
            <div class="service-title-ar">آراء حقيقية</div>
          </div>
        </div>
      </div>

      <div class="footer-bar">
        <div class="contact-unit">
          <div class="contact-circle">&#128222;</div>
          <div>
            <div class="contact-sub">Call &amp; WhatsApp (24/7)</div>
            <div class="contact-main">+966 54 746 9226</div>
          </div>
        </div>

        <div class="contact-unit">
          <div class="contact-circle">&#9993;</div>
          <div>
            <div class="contact-sub">Email Support</div>
            <div class="contact-main">skmovers41@gmail.com</div>
          </div>
        </div>

        <div class="location-pill">
          <span>&#128205;</span> Riyadh, Saudi Arabia
        </div>
      </div>

      <div class="bottom-copyright">
        &copy; ${new Date().getFullYear()} SK Movers. All rights reserved. &bull; Official Customer Reviews Scan Card &bull; www.skmovers.business/reviews
      </div>
    </div>
  </div>

  <!-- PAGE 2: PRINTABLE REVIEW DISPLAY & CUTOUT STICKER CARDS -->
  <div class="page">
    <div class="top-gradient-bar"></div>

    <div class="content-wrap">
      <div class="page2-header">
        <h2>Printable Review Cards &amp; Cutout Stickers</h2>
        <p>Cut along the dashed lines to use as driver handover cards, receipt slips, or truck stickers.</p>
      </div>

      <div class="cards-layout">
        <div class="counter-card">
          <div class="cut-line-tag">&#9986; Cut Along Border &bull; Counter / Handover Card</div>
          <img class="counter-qr" src="${qrDataUrl}" alt="Reviews QR" />
          <div class="counter-info">
            <div class="counter-badge">&#9733;&#9733;&#9733;&#9733;&#9733; CUSTOMER FEEDBACK</div>
            <div class="counter-title">Loved Our Service? Leave Us a Review!</div>
            <div class="counter-ar">هل أعجبتك خدماتنا؟ امسح الرمز وقيّم تجربتك</div>
            <div class="counter-desc">Your feedback helps other families and businesses in Riyadh choose safe, reliable movers. Scan with your phone camera — takes less than 30 seconds.</div>
            <div class="counter-links">
              <span class="counter-web">www.skmovers.business/reviews</span>
              <span class="counter-phone">+966 54 746 9226</span>
            </div>
          </div>
        </div>

        <div class="small-cards-row">
          <div class="sticker-card">
            <div class="cut-line-tag">&#9986; Truck / Box Sticker</div>
            <div class="sticker-title">Review SK Movers</div>
            <div class="sticker-ar">قيّم خدماتنا الآن</div>
            <img class="sticker-qr" src="${qrDataUrl}" alt="Reviews QR" />
            <div class="sticker-url">www.skmovers.business/reviews</div>
            <div class="sticker-barcode">
              <svg id="barcode-sticker-1"></svg>
            </div>
          </div>

          <div class="sticker-card">
            <div class="cut-line-tag">&#9986; Receipt / Invoice Badge</div>
            <div class="sticker-title">Share Your Experience</div>
            <div class="sticker-ar">رأيك يهمنا &bull; الرياض</div>
            <img class="sticker-qr" src="${qrDataUrl}" alt="Reviews QR" />
            <div class="sticker-url">Scan or visit /reviews</div>
            <div class="sticker-barcode">
              <svg id="barcode-sticker-2"></svg>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bar">
        <div class="contact-unit">
          <div class="contact-circle">&#11088;</div>
          <div>
            <div class="contact-sub">Direct Reviews Page</div>
            <div class="contact-main">${REVIEW_URL}</div>
          </div>
        </div>
        <div class="location-pill">
          <span>&#128666;</span> 24/7 Shifting Across Riyadh
        </div>
      </div>

      <div class="bottom-copyright">
        SK Movers Riyadh &bull; Printable Customer Review Kit &bull; www.skmovers.business/reviews
      </div>
    </div>
  </div>

  <script>
    ${jsbarcodeContent}

    JsBarcode("#barcode-page1", "${REVIEW_URL}", {
      format: "CODE128",
      lineColor: "#0F172A",
      width: 1.35,
      height: 42,
      displayValue: true,
      fontSize: 11,
      font: "system-ui, -apple-system, sans-serif",
      fontOptions: "600",
      textMargin: 3,
      margin: 4
    });

    JsBarcode("#barcode-sticker-1", "SKMOVERS-REVIEWS", {
      format: "CODE128",
      lineColor: "#0F172A",
      width: 1.4,
      height: 32,
      displayValue: true,
      fontSize: 10,
      margin: 2
    });

    JsBarcode("#barcode-sticker-2", "RATE-SKMOVERS", {
      format: "CODE128",
      lineColor: "#0F172A",
      width: 1.4,
      height: 32,
      displayValue: true,
      fontSize: 10,
      margin: 2
    });
  </script>
</body>
</html>`;

  const htmlPath = path.join(scriptsDir, 'reviews-barcode-flyer.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');

  const singleHtmlContent = htmlContent.replace(/<!-- PAGE 2:[\s\S]*?(?=\s*<script>)/, '');
  const singleHtmlPath = path.join(scriptsDir, 'reviews-barcode-flyer-single.html');
  fs.writeFileSync(singleHtmlPath, singleHtmlContent, 'utf8');

  // 5. Render PDFs & Preview Screenshot via Microsoft Edge
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const outPdfRoot = path.join(projectRoot, 'SK_Movers_Reviews_Barcode.pdf');
  const outPdfPublic = path.join(publicDir, 'SK_Movers_Reviews_Barcode.pdf');
  const outFlyerPdfRoot = path.join(projectRoot, 'SK_Movers_Reviews_Barcode_Flyer.pdf');
  const outFlyerPdfPublic = path.join(publicDir, 'SK_Movers_Reviews_Barcode_Flyer.pdf');
  const outPreviewPng = path.join(scriptsDir, 'reviews-barcode-page1-preview.png');

  const htmlUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
  const singleHtmlUrl = 'file:///' + singleHtmlPath.replace(/\\/g, '/');

  execSync(
    `"${edgePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${outPdfRoot}" "${htmlUrl}"`,
    { stdio: 'inherit' }
  );
  fs.copyFileSync(outPdfRoot, outPdfPublic);
  console.log('2-Page Reviews PDF created at:', outPdfRoot);

  execSync(
    `"${edgePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${outFlyerPdfRoot}" "${singleHtmlUrl}"`,
    { stdio: 'inherit' }
  );
  fs.copyFileSync(outFlyerPdfRoot, outFlyerPdfPublic);
  console.log('1-Page Reviews Flyer PDF created at:', outFlyerPdfRoot);

  execSync(
    `"${edgePath}" --headless=new --disable-gpu --window-size=794,1123 --screenshot="${outPreviewPng}" "${singleHtmlUrl}"`,
    { stdio: 'inherit' }
  );
  console.log('Preview screenshot created at:', outPreviewPng);
}

generateReviewsBarcodeAssets().catch((err) => {
  console.error(err);
  process.exit(1);
});
