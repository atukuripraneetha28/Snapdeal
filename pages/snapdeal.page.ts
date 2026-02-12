import { Page, expect } from '@playwright/test';
import { log } from '../utils/logger';
 
export class SnapdealPage {
  constructor(private page: Page) {}
 
  private searchBox = '#inputValEnter';
  private searchBtn = '.searchformButton';
  private products = '.product-tuple-listing';
  private fromPrice = 'input[name="fromVal"]';
  private toPrice = 'input[name="toVal"]';
  private priceGoBtn = '.price-go-arrow';
 
  async openSnapdeal() {
    log('Opening Snapdeal');
    await this.page.goto('https://www.snapdeal.com', {
      waitUntil: 'domcontentloaded',
    });
    await expect(this.page).toHaveURL(/snapdeal\.com/i);
  }
 
  async searchBluetoothHeadphones() {
    log('Searching Bluetooth Headphones');
 
    const searchBoxVisible = await this.page
      .locator(this.searchBox)
      .isVisible()
      .catch(() => false);
 
    if (searchBoxVisible) {
      await this.page.fill(this.searchBox, 'Bluetooth headphone');
 
      await Promise.any([
        this.page.keyboard.press('Enter'),
        this.page.locator(this.searchBtn).click().catch(() => {}),
      ]);
    } else {
      await this.page.goto(
        'https://www.snapdeal.com/search?keyword=Bluetooth%20headphone',
        { waitUntil: 'domcontentloaded' }
      );
    }
 
    const results = this.page.locator(this.products);
    await results.first().waitFor({ state: 'attached', timeout: 15000 });
    expect(await results.count()).toBeGreaterThan(0);
  }
 
  async sortByPopularity() {
    log('Sorting by Popularity');
 
    const url = new URL(this.page.url());
    url.searchParams.set('sort', 'plrty');
 
    await this.page.goto(url.toString(), {
      waitUntil: 'domcontentloaded',
    });
 
    await expect(this.page).toHaveURL(/sort=plrty/i);
  }
 
  async applyPriceFilter(min = 700, max = 1400) {
    log(`Applying price filter ₹${min} - ₹${max}`);
 
    await this.page.fill(this.fromPrice, String(min));
    await this.page.fill(this.toPrice, String(max));
    await this.page.click(this.priceGoBtn);
 
    await Promise.race([
      this.page.waitForLoadState('networkidle'),
      this.page.waitForTimeout(2000),
    ]);
 
    const count = await this.page.locator(this.products).count();
    expect(count).toBeGreaterThan(0);
  }
 
  async extractTopFiveProducts() {
    log('Extracting top 5 products');
 
    const cards = this.page.locator(this.products);
    await cards.first().waitFor({ state: 'attached', timeout: 10000 });
 
    const total = Math.min(5, await cards.count());
 
    console.log('\n🔷 Top 5 Bluetooth Headphones (₹700–₹1400)\n');
 
    for (let i = 0; i < total; i++) {
      const card = cards.nth(i);
 
      const name =
        (await card
          .locator('.product-title, .product-title-wrap')
          .first()
          .innerText()
          .catch(() => 'Name N/A')) || 'Name N/A';
 
      const price =
        (await card
          .locator('.product-price')
          .first()
          .innerText()
          .catch(() => 'Price N/A')) || 'Price N/A';
 
      console.log(`${i + 1}. ${name} - ${price}`);
    }
  }
}
 