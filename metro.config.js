const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for additional file types if needed
config.resolver.assetExts.push(
  // Add any additional asset extensions here
  'db', 'mp3', 'ttf', 'obj', 'png', 'jpg'
);

// Add support for resolving .web.js extensions for web-specific modules
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Add polyfills for web compatibility
config.resolver.alias = {
  ...config.resolver.alias,
  'react-native-url-polyfill/auto': 'react-native-url-polyfill/auto',
};

module.exports = config;
