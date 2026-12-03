const { withSettingsGradle } = require('expo/config-plugins');

const MARKER = '// [withWindowsCmake] Use long-path-aware CMake/Ninja on Windows';

const withWindowsCmake = (config, { cmakeVersion = '4.1.2' } = {}) => {
  return withSettingsGradle(config, (mod) => {
    const contents = mod.modResults.contents;

    if (contents.includes(MARKER)) {
      return mod;
    }

    const snippet = `
${MARKER}
if (System.getProperty("os.name").toLowerCase().contains("windows")) {
  gradle.beforeProject { proj ->
    ["com.android.library", "com.android.application"].each { pluginId ->
      proj.plugins.withId(pluginId) {
        def ext = proj.extensions.findByName("android")
        if (ext != null && ext.externalNativeBuild?.cmake != null) {
          ext.externalNativeBuild.cmake.version = "${cmakeVersion}"
          ext.defaultConfig.externalNativeBuild.cmake.arguments("-DCMAKE_POLICY_VERSION_MINIMUM=3.5")
        }
      }
    }
  }
}
`;

    mod.modResults.contents = `${contents.trimEnd()}\n${snippet}`;
    return mod;
  });
};

module.exports = withWindowsCmake;
