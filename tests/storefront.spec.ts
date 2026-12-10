import { test, expect } from "@playwright/test";

test("listing, live search and empty state", async ({page})=>{
  await page.goto("/");
  await expect(page.getByRole("heading",{name:"Product Listing"})).toBeVisible();
  await expect(page.locator("article")).toHaveCount(9);
  await page.getByRole("searchbox").fill("camera");
  await expect(page.locator("article")).toHaveCount(1);
  await expect(page).toHaveURL(/q=camera/);
  await page.getByRole("searchbox").fill("nonexistent-product");
  await expect(page.getByRole("heading",{name:"No products found"})).toBeVisible();
  await page.getByRole("button",{name:"Clear filters"}).click();
  await expect(page.locator("article")).toHaveCount(9);
});

test("combined URL filters, reset and navigation", async ({page})=>{
  await page.goto("/?category=electronics&price=0-250");
  await expect(page.locator("article")).toHaveCount(2);
  await expect(page.getByRole("radio",{name:"Electronics",exact:true}).first()).toBeChecked();
  await expect(page.getByRole("slider",{name:"Maximum price"})).toHaveValue("250");
  await page.getByRole("radio",{name:"Clothing",exact:true}).first().click();
  await expect(page).toHaveURL(/category=clothing/);
  await expect(page.locator("article")).toHaveCount(4);
  await page.goBack();
  await expect(page.locator("article")).toHaveCount(2);
  await page.getByRole("slider",{name:"Maximum price"}).focus();
  await page.keyboard.press("Home");
  await expect(page.getByRole("heading",{name:"No products found"})).toBeVisible();
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  await expect(page.locator("article")).toHaveCount(9);
});

test("detail quantity selection and persistent cart",async({page})=>{
  await page.goto("/");
  await page.getByRole("link",{name:"Running Shoes",exact:true}).first().click();
  await expect(page).toHaveURL(/product\/running-shoes/);
  await expect(page.getByRole("heading",{name:"Running Shoes"})).toBeVisible();
  await page.getByRole("button",{name:"Increase quantity"}).click();
  await page.getByRole("button",{name:"Add to Cart"}).click();
  await expect(page.getByRole("link",{name:"Cart, 2 items"})).toBeVisible();
  await page.getByRole("link",{name:"Cart, 2 items"}).click();
  await expect(page.getByText("$198",{exact:true}).first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole("link",{name:"Cart, 2 items"})).toBeVisible();
  await page.getByRole("button",{name:"Increase quantity for Running Shoes"}).click();
  await expect(page.getByRole("link",{name:"Cart, 3 items"})).toBeVisible();
  await expect(page.getByText("$297",{exact:true}).first()).toBeVisible();
  await page.getByRole("button",{name:"Remove Running Shoes"}).click();
  await expect(page.getByRole("heading",{name:"Your cart is empty"})).toBeVisible();
});

test("quick add, badge and cross-page search",async({page})=>{
  await page.goto("/");
  await page.locator("article").first().getByRole("button",{name:"Add to Cart"}).click();
  await page.locator("article").first().getByRole("button",{name:"Add to Cart"}).click();
  await expect(page.getByRole("link",{name:"Cart, 2 items"})).toBeVisible();
  await page.getByRole("link",{name:"Cart, 2 items"}).click();
  await page.getByRole("searchbox").fill("lamp");
  await page.getByRole("searchbox").press("Enter");
  await expect(page).toHaveURL(/q=lamp/);
  await expect(page.locator("article")).toHaveCount(1);
});

test("invalid product and responsive grids",async({page})=>{
  await page.goto("/product/missing");
  await expect(page.getByRole("heading",{name:"Product or page not found"})).toBeVisible();
  await page.goto("/");
  for(const [width,cols] of [[375,1],[768,2],[1280,3]]){
    await page.setViewportSize({width,height:900});
    await expect(page.locator("article")).toHaveCount(9);
    const columns=await page.locator("article").first().locator("..").evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length);
    expect(columns).toEqual(cols);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  }
});
