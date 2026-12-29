// Fixed zone ahead of UTC so local-date bugs show up on any machine.
process.env.TZ = 'Asia/Kolkata';

module.exports = {
  preset: 'react-native',
  setupFiles: ['./jest.setup.js'],
  // These ship untranspiled ES modules
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native[^/]*|@react-native(-community|-firebase)?|@react-navigation)/)',
  ],
};
