// Fixed zone ahead of UTC so local-date bugs show up on any machine.
process.env.TZ = 'Asia/Kolkata';

module.exports = {
  preset: 'react-native',
  setupFiles: ['./jest.setup.js'],
};
