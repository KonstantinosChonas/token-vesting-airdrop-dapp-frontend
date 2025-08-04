module.exports = function override(config) {
  const sourceMapLoader = config.module.rules.find(
    (rule) => rule.loader && rule.loader.includes("source-map-loader")
  );
  if (sourceMapLoader) {
    sourceMapLoader.exclude = [
      /node_modules\/@ethersproject/,
      /node_modules\/@web3-react/,
    ];
  }
  return config;
};
