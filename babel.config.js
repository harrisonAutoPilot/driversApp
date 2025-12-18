module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: [
          '.js',
          '.jsx',
          '.ts',
          '.tsx',
          '.android.js',
          '.android.tsx',
          '.ios.js',
          '.ios.tsx',
          '.json',
        ],
        alias: {
          '@': './app',
          '@components': './app/component',
          '@screens': './app/screen',
          '@assets': './app/asset',
          '@navigation': './app/navigation',
          '@services': './app/httpRequest',
          '@store': './app/redux',
          '@helpers': './app/helper',
          '@config': './app/config',
          // Legacy aliases for backward compatibility
          Component: './app/component',
          Screen: './app/screen',
          Asset: './app/asset',
          Navigation: './app/navigation',
          Request: './app/httpRequest',
          Store: './app/redux',
          Helper: './app/helper',
        },
      },
    ],
    'react-native-reanimated/plugin', // Keep this at the end
  ],
};