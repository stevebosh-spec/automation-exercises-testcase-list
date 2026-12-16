import { test, expect } from '@playwright/test';

test('Register User Test', async ({ page }) => {
  //launch browser and navigate to -
  await page.goto('https://automationexercise.com/');
  // Click on 'Consent' button of pop up -
  const consentButton = page.getByRole('button', { name: 'Consent' });
  let consentVisible = false;
  try {
    await consentButton.waitFor({ state: 'visible', timeout: 3000 });
    consentVisible = true;
  } catch {
    // The consent popup is optional and may not be shown.
  }
  if (consentVisible) {
    await consentButton.click();
  }
  // Expect home page to be visible
  await expect(page).toHaveURL('https://automationexercise.com/')
  // Click on Sign up button -
  await page.getByRole('link', { name: ' Signup / Login' }).click()
  // Assert sign up page is visible -
  await expect(page.getByText('New User Signup!')).toBeVisible()
  // Enter details and click on 'Signup' button -
  // Name -
  await page.getByRole('textbox', { name: 'Name' }).pressSequentially('Steven Testers', {delay: 125})
  // Email -
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').pressSequentially('steve.test34@gmail.com', {delay:125})
  // Sign up button -
  await page.getByRole('button', { name: 'Signup' }).click()
  // Verify that 'ENTER ACCOUNT INFORMATION' is visible
  await expect(page.getByText('Enter Account Information')).toBeVisible()
  // Fill in details - Title, PW, DOB
  await page.getByRole('radio', { name: 'Mr.' }).click()
  await page.getByRole('textbox', { name: 'Password *' }).pressSequentially('Boshers@b123TY', {delay:125});
  await page.locator('#days').selectOption('26');
  await page.locator('#months').selectOption('9');
  await page.locator('#years').selectOption('1977');
  // Select 'Sign up' check box and Newsletter-
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' })
  await page.getByRole('checkbox', { name: 'Receive special offers from' })
  // Fill in Details - 
  await page.getByRole('textbox', { name: 'First name *' }).fill('Stevena')
  await page.getByRole('textbox', { name: 'Last name *' }).fill('Boshera')
  await page.getByRole('textbox', { name: 'Company', exact: true }).fill('Boshers R Us ltda')
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('10 Bosher Street')
  // Select option from Dropdown -
await page.getByText('Country *').selectOption('United States')
await page.getByRole('textbox', { name: 'State *' }).fill( 'Arizona')
await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('Phoenix')
await page.locator('#zipcode').fill('AZ 8398783')
await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('826682828')
// Click on Create Account button - 
await page.getByRole('button', { name: 'Create Account' }).click()
// Verify 'Account Created text is visible -
await expect(page.getByText('Account Created!')).toBeVisible()
// Click on 'Continue' button -
await page.getByRole('link', { name: 'Continue' }).click()
// Now delete Account -
await page.getByRole('link', { name: ' Delete Account' }).click()
// Verify account is deleted and click continue button
await expect(page.getByText('Account Deleted!')).toBeVisible()
await page.getByRole('link', { name: 'Continue' }).click()
});

//test('Error message when clicking signup button with no details', async ({ page }) => {

///})

//test('get started link', async ({ page }) => {
//  await page.goto('https://playwright.dev/');

  // Click the get started link.
//  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
//  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
//});
