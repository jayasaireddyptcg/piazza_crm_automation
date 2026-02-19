module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.resolve.extensions = [
        '.ts',
        '.tsx',
        '.js',
        '.jsx',
        '.json',
      ];
      return webpackConfig;
    },
  },
};
