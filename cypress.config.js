module.exports = {
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://demoqa.com/',
    viewportWidth: 1920, 
    viewportHeight: 1080,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
};
