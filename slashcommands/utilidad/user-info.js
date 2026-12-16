const {
  SlashCommandBuilder,
  EmbedBuilder,
  InteractionContextType,
} = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("info")
    .setDescription("📑 Check the discord information.")
    .setContexts(InteractionContextType.Guild) // guild only: roles and join date don't exist in DMs
    .addSubcommand((command) =>
      command
        .setName("user")
        .setDescription("💫 Displays a user's information.")
        .addUserOption(
          (option) =>
            option
              .setName("target")
              .setDescription("🤑 User wishing to make an inquiry.")
              .setRequired(false), // optional: defaults to the user who ran the command
        ),
    ),
  async execute(interaction) {
    const sub = interaction.options.getSubcommand();

    if (sub === "user") {
      await interaction.deferReply(); // fetching the member can take longer than the 3s interaction timeout

      const user = interaction.options.getUser("target") || interaction.user; // fall back to the command author

      const member = await interaction.guild.members
        .fetch(user.id)
        .catch(() => null); // null when the user is not in this server

      const createdAt = Math.floor(user.createdTimestamp / 1000); // Discord timestamps use seconds, not milliseconds

      const joinedAt = member?.joinedTimestamp
        ? Math.floor(member.joinedTimestamp / 1000)
        : null;

      // roles as mentions, highest first (@everyone excluded because its id equals the guild id)
      const role = member
        ? member.roles.cache
            .filter((rol) => rol.id !== interaction.guild.id)
            .sort((a, b) => b.position)
            .map((rol) => `<@&${rol.id}>`)
        : [];

      const maxRole = 15; // embed field values are limited to 1024 chars, so cap the list

      const listRole = !member
        ? "Information not available"
        : role.length === 0
          ? "No roles"
          : role.slice(0, maxRole).join(", ") +
            (role.length > maxRole
              ? `\nY ${role.length - maxRole} more roles` // parentheses fix: without them "+" and ">" were mixed in one expression
              : "");

      const avatar = user.displayAvatarURL({ size: 512 });

      const embed = new EmbedBuilder()
        .setColor("Red")
        .setTitle("User Information")
        .setThumbnail(avatar)
        .addFields(
          { name: "User", value: user.username, inline: true },
          {
            name: "Nickname",
            value: member
              ? member.nickname || "No nickname"
              : "Information not available",
            inline: true,
          },
          {
            name: "Account type",
            value: user.bot ? "Bot" : "Human",
            inline: true,
          },
          { name: "User ID", value: user.id, inline: true },
          {
            name: "Account created",
            value: `<t:${createdAt}:F> (<t:${createdAt}:R>)`, // F = full date, R = relative time
            inline: true,
          },
          {
            name: "Joined server",
            value: joinedAt
              ? `<t:${joinedAt}:F> (<t:${joinedAt}:R>)`
              : "Information not available",
            inline: true,
          },
          { name: `Roles [${role.length}]`, value: listRole, inline: false },
        )
        .setFooter({
          text: `Requested by ${interaction.user.tag}`,
          iconURL: interaction.user.displayAvatarURL({ size: 512 }),
        })
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });
    }
  },
};
