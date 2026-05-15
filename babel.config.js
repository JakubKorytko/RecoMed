module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          'react-compiler': {
            compilationMode: 'infer',
            panicThreshold: 'critical_errors',
          },
        },
      ],
    ],
    plugins: [
      [
        "babel-plugin-module-resolver",
        {
            root: ["."],
            alias: {
                "@app": "./app",
                "@src": "./src",
                "@components": "./src/components",
                "@api": "./src/api",
                "@navigation": "./src/navigation",
                "#app": "./src/core",
            }
        },
      ],
    ],
  };
};
