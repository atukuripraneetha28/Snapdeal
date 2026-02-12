import { test as base } from '@playwright/test';
import { SnapdealPage } from '../pages/snapdeal.page';
 
type Fixtures = {
  snapdealPage: SnapdealPage;
};
 
export const test = base.extend<Fixtures>({
  snapdealPage: async ({ page }, use) => {
    await use(new SnapdealPage(page));
  },
});
 
export { expect } from '@playwright/test';