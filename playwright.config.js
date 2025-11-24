// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  timeout: 80 *100,
  expect:{
    timeout:8000,
  },
   
  reporter:'html',
  use: {
  
  browserName : 'chromium',
  headless:false, 
  screenshots:'retain-on-failure', // 'on', 'off', 'only-on-failure'

  trace:'retain-on-failure', // 'on', 'off', 'retain-on-failure'
  


  
    // trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */  
});
module.exports=config
