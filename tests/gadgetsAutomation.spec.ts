import { test, expect } from '../fixtures/test-fixtures';
 
test.describe('Gadgets Automation - Snapdeal', () => {
  test('Sort by Popularity + Apply Price Filter + Extract Top 5', async ({
    snapdealPage,
    page,
  }) => {
    await snapdealPage.openSnapdeal();
    await snapdealPage.searchBluetoothHeadphones();
    await snapdealPage.sortByPopularity();
    await snapdealPage.applyPriceFilter(700, 1400);
    await snapdealPage.extractTopFiveProducts();
 
    await expect(page).toHaveURL(/snapdeal\.com/i);
  });
});