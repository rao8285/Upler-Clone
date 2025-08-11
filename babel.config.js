// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
//    "plugins": [
//     ["@babel/plugin-transform-react-jsx", {
//       "throwIfNamespace": false
//     }]
//   ]
// };
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module:react-native-dotenv', {
      moduleName: '@env',
      path: '.env',
      allowUndefined: false
    }],
    ["@babel/plugin-transform-react-jsx", {
      "throwIfNamespace": false
    }]
  ]
};
