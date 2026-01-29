import { test } from '@playwright/test';

test('wait for response and log request body', async ({ page }) => {
  const promise = page.waitForResponse(
    (response) =>
      response.request().method() === 'GET' &&
      // GET request from google.com chosen from devtools
      // inspecting devtools shows that this request returns a JSON response
      response.request().url().includes('rs=') &&
      response.status() === 200
  );

  await page.goto('https://google.com');

  const response = await promise;
  const responseBody = (await response.json()) as object;

  console.log(responseBody);
});
