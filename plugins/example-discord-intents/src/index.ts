const eventIntents = {
  messageCreate: ["GuildMessages"],
  guildMemberAdd: ["GuildMembers"],
  voiceStateUpdate: ["GuildVoiceStates"],
  presenceUpdate: ["GuildPresences"]
};

export default {
  name: "@tsundere/plugin-discord-intents",
  hooks: {
    "diagnostics:discord": async (context: { eventName?: keyof typeof eventIntents }) => {
      const intents = context.eventName ? eventIntents[context.eventName] ?? [] : [];
      return intents.map((intent) => ({
        severity: "warning",
        message: `${context.eventName} requires ${intent}.`
      }));
    }
  }
};
