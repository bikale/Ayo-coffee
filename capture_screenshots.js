import puppeteer from 'puppeteer';
import fs from 'fs';

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Set viewport to a standard desktop size
    await page.setViewport({ width: 1440, height: 900 });

    console.log('Navigating to localhost...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });

    // Create screenshots directory
    if (!fs.existsSync('screenshots')) {
        fs.mkdirSync('screenshots');
    }

    console.log('Taking Hero screenshot...');
    await page.screenshot({ path: 'screenshots/hero.png' });

    console.log('Taking About screenshot...');
    // Scroll to About section
    await page.evaluate(() => {
        document.getElementById('about').scrollIntoView();
    });
    // Wait for scroll and any animations
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: 'screenshots/about.png' });

    console.log('Taking Contact/Map screenshot...');
    // Scroll to Contact section
    await page.evaluate(() => {
        document.getElementById('contact').scrollIntoView();
    });
    // Wait for map to load tiles
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: 'screenshots/contact.png' });

    await browser.close();
    console.log('Done!');
})();
