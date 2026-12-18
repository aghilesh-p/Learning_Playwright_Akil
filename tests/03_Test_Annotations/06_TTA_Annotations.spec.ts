import{test,expect} from '@playwright/test';

test('verify the annotations',async({page})=>{
    // will use this 95%
});

test.skip('checkout with paypal',async({page})=>{
    // never execute
});

//test.only('login with valid credentials',async({page})=>{
    // only this test will execute
//});

//test.fail('login with invalid credentials',async({page})=>{
    // this test will fail
//});

test.fixme('upload the file',async({page})=>{
    // this test is not ready yet, will be fixed in future - skipped
});

test('full regression test',async({page})=>{
    test.slow();
    console.log(test.info().timeout);
    // this test is slow, will be executed with more time
});

test('mobile layout',async({page,browserName})=>{
    test.fixme(browserName==='webkit','mobile layout is not supported in webkit');
    await page.goto('https://example.com');
    // this test will be skipped in webkit browser
});
