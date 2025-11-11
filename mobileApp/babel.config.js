// module.exports = function(api) {
//   api.cache(true);
//   return {
//     presets: ['babel-preset-expo'],
//     plugins: [
//       // 'nativewind/babel'
//       // 'react-native-reanimated/plugin',
//         'react-native-worklets/plugin',
//     ],
//   };
// };


module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
        "nativewind/babel",
        'react-native-worklets/plugin'
    ],
  };
};