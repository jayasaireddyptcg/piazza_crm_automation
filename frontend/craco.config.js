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
      
      const oneOfRule = webpackConfig.module.rules.find((rule) => rule.oneOf);
      if (oneOfRule) {
        const tsxRule = oneOfRule.oneOf.find(
          (rule) => rule.test && rule.test.toString().includes('tsx')
        );
        if (tsxRule) {
          tsxRule.include = undefined;
        }
      }
      
      return webpackConfig;
    },
  },
};
