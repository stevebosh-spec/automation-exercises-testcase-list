import { test, expect } from "@playwright/test";

// Hook created to avoid duplication of code -
test.beforeEach(async ({page}) => {
  //launch browser and navigate to -
  await page.goto("https://automationexercise.com/");

  // Click on 'Consent' button of pop up if it appears !
  const consentButton = page.getByRole("button", { name: "Consent" });
  if (await consentButton.isVisible()) {
    await consentButton.click();
    console.log("Consent button clicked");
  } else {
    console.log("Consent button not displayed");
  }

  // Expect home page to be visible
  await expect(page).toHaveURL("https://automationexercise.com/");
}

) 

test("Register User", async ({ page }) => {
  
  // Click on Sign up button -
  await page.getByRole("link", { name: " Signup / Login" }).click();
  // Assert sign up page is visible -
  await expect(page.getByText("New User Signup!")).toBeVisible();
  // Enter details and click on 'Signup' button -
  // Name -
  await page
    .getByRole("textbox", { name: "Name" })
    .pressSequentially("Steven Testers", { delay: 125 });
  // Email -
  await page
    .locator("form")
    .filter({ hasText: "Signup" })
    .getByPlaceholder("Email Address")
    .pressSequentially("steve.test34@gmail.com", { delay: 125 });
  // Sign up button -
  await page.getByRole("button", { name: "Signup" }).click();
  // Verify that 'ENTER ACCOUNT INFORMATION' is visible
  await expect(page.getByText("Enter Account Information")).toBeVisible();
  // Fill in details - Title, PW, DOB
  await page.getByRole("radio", { name: "Mr." }).click();
  await page
    .getByRole("textbox", { name: "Password *" })
    .pressSequentially("Boshers@b123TY", { delay: 125 });
  await page.locator("#days").selectOption("26");
  await page.locator("#months").selectOption("9");
  await page.locator("#years").selectOption("1977");
  // Select 'Sign up' check box and Newsletter-
  await page.getByRole("checkbox", { name: "Sign up for our newsletter!" });
  await page.getByRole("checkbox", { name: "Receive special offers from" });
  // Fill in Details -
  await page.getByRole("textbox", { name: "First name *" }).fill("Stevena");
  await page.getByRole("textbox", { name: "Last name *" }).fill("Boshera");
  await page
    .getByRole("textbox", { name: "Company", exact: true })
    .fill("Boshers R Us ltda");
  await page
    .getByRole("textbox", { name: "Address * (Street address, P." })
    .fill("10 Bosher Street");
  // Select option from Dropdown -
  await page.getByText("Country *").selectOption("United States");
  await page.getByRole("textbox", { name: "State *" }).fill("Arizona");
  await page.getByRole("textbox", { name: "City * Zipcode *" }).fill("Phoenix");
  await page.locator("#zipcode").fill("AZ 8398783");
  await page
    .getByRole("textbox", { name: "Mobile Number *" })
    .fill("826682828");
  // Click on Create Account button -
  await page.getByRole("button", { name: "Create Account" }).click();
  // Verify 'Account Created text is visible -
  await expect(page.getByText("Account Created!")).toBeVisible();
  // Click on 'Continue' button -
  await page.getByRole("link", { name: "Continue" }).click();
  // Now delete Account -
  await page.getByRole("link", { name: " Delete Account" }).click();
  // Verify account is deleted and click continue button
  await expect(page.getByText("Account Deleted!")).toBeVisible();
  await page.getByRole("link", { name: "Continue" }).click();
});

test('Error message for incorrect details', async ({ page }) => {
  // Click on Sign up button -
  await page.getByRole("link", { name: " Signup / Login" }).click();
  // Assert 'Login to your account' is visible -
  await expect(page.getByText('Login to your account')).toBeVisible();
  // Enter incorrect email and password details -
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('incorrect.email@gmail.com')
  await page.getByRole('textbox', { name: 'Password' }).fill('incorrectPW')
  // Click the login button
  await page.getByRole('button', { name: 'Login' }).click()
  // Verify error message is displayed -
  await expect(page.getByText("Your email or password is")).toBeVisible();

})

test('Register with existing email', async ({ page }) => {
  // Click on Sign up button -
  await page.getByRole("link", { name: " Signup / Login" }).click();
  // Assert 'Login to your account' is visible -
  await expect(page.getByText('Login to your account')).toBeVisible();
  // Enter incorrect email and password details -
  await page.getByRole('textbox', { name: 'Name' }).fill('Testers Test')
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('Steve1977.exisiting@gmail.com')
  // Click the 'Sign Up' button -
  await page.getByRole('button', { name: 'Signup' }).click()
  // Verify error message is displayed -
  await expect(page.getByText("Email Address already exist!")).toBeVisible();

})

test('All products details page', {tag: ['@visual']}, async ({ page }) => {
  
  // Click on Products button -
  await page.getByRole('link', { name: ' Products' }).click()
  // Verify user is navigated to 'All Products' page -
  await expect(page).toHaveURL("https://automationexercise.com/products")
  // verify products list is visible -
  await expect(page.getByText("All Products")).toBeVisible()
  // Click on 'View Product' of first itme in list
  await page.getByRole('link', { name: ' View Product' }).first().click()
  // Verify product page is displayed
  await expect(page).toHaveURL("https://automationexercise.com/product_details/1")
  // Verfiy product details: product name, category, price, availability, condition, brand are displayed
  await expect(page.getByText("Blue Top")).toBeVisible();
  await expect(page.getByText("Category: Women > Tops")).toBeVisible();
  await expect(page.getByText('Rs.')).toBeVisible()
  await expect(page.getByText('Availability: In Stock')).toBeVisible()
  await expect(page.getByText('Condition: New')).toBeVisible()
})

