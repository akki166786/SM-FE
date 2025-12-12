/** @type { import('@storybook/react').StorybookConfig } */
const config = {
  stories: ['../components/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react',
    options: {
      builder: '@storybook/builder-webpack5',
    },
  },
  docs: {
    autodocs: 'tag',
  },
  webpackFinal: async (config) => {
    config.resolve.extensionAlias = {
      '.js': ['.tsx', '.ts', '.js'],
    };
    return config;
  },
};
export default config;
