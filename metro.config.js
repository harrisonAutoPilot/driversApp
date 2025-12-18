const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  resolver: {
    enableGlobalPackages: true,
    alias: {
      '@': path.resolve(__dirname, 'app'),
      '@components': path.resolve(__dirname, 'app/component'),
      '@screens': path.resolve(__dirname, 'app/screen'),
      '@assets': path.resolve(__dirname, 'app/asset'),
      '@navigation': path.resolve(__dirname, 'app/navigation'),
      '@services': path.resolve(__dirname, 'app/httpRequest'),
      '@store': path.resolve(__dirname, 'app/redux'),
      '@helpers': path.resolve(__dirname, 'app/helper'),
      '@config': path.resolve(__dirname, 'app/config'),
      // Legacy aliases for backward compatibility
      Component: path.resolve(__dirname, 'app/component'),
      Screen: path.resolve(__dirname, 'app/screen'),
      Asset: path.resolve(__dirname, 'app/asset'),
      Navigation: path.resolve(__dirname, 'app/navigation'),
      Request: path.resolve(__dirname, 'app/httpRequest'),
      Store: path.resolve(__dirname, 'app/redux'),
      Helper: path.resolve(__dirname, 'app/helper'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
