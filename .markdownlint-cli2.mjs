export default {
  globs: ["**/*.md", "!.ci-apex-plugins/**", "!node_modules/**", "!site/node_modules/**", "!site/dist/**"],
  gitignore: true,
  config: {
    default: true,
    MD013: false,
    MD024: false,
    MD025: {
      front_matter_title: "",
    },
    MD028: false,
    MD029: false,
    MD033: false,
    MD036: false,
    MD040: false,
    MD060: false,
  },
};
