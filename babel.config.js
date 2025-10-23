// babel.config.js
module.exports = {
  presets: [
    '@babel/preset-env', // ל-JavaScript מודרני
    ['@babel/preset-react', { runtime: 'automatic' }] // ל-React ו-JSX
  ],
};