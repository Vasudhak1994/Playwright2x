const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30_000,
    use: {
        headless: true,
        trace: 'on-first-retry',
    },
    reporter: [['list'], ['html', { open: 'never' }]],
});
