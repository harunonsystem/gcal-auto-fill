import { defineConfig } from 'wxt'

export default defineConfig({
  srcDir: 'src',
  manifest: ({ browser }) => ({
    name: 'GCal Auto Fill',
    homepage_url: 'https://github.com/harunonsystem/gcal-auto-fill',
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              id: 'gcal-auto-fill@harunonsystem.github.io',
              strict_min_version: '140.0',
              data_collection_permissions: {
                required: ['none'],
              },
            },
          },
        }
      : {}),
  }),
})
