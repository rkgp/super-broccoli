/* Makes the link-preview image (assets/og.png, 1200x630) from the built hub.
   Usage: node build.mjs && node tools/og.cjs */
const { chromium } = require('playwright');
const path = require('path');
const css = `
.bar, .barright, .credit, .cta, .links, .contactwrap { display:none !important; }
.panel { background:transparent !important; border-color:transparent !important; box-shadow:none !important; backdrop-filter:none !important; max-width:1000px !important; width:1000px !important; }
.panel .name { font-size:60px !important; white-space:nowrap !important; }
.panel .role { font-size:17px !important; }
.panel .pitch { font-size:20px !important; }`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  await p.waitForTimeout(2500);
  await p.addStyleTag({ content: css });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.resolve(__dirname, '../assets/og.png') });
  await b.close();
})();
