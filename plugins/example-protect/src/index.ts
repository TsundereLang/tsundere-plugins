export default {
  name: "@tsundere/plugin-protect",
  hooks: {
    "compiler:beforeEmit": async (context: { profile?: string }) => {
      return {
        profile: context.profile ?? "standard"
      };
    },
    "compiler:afterEmit": async (context: { buildId?: string }) => {
      return {
        buildId: context.buildId ?? "pending"
      };
    }
  }
};
