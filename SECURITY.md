# Privacy and safe use

**Relay sends no data to Oyeah.** Setup and the Vault preview run locally without telemetry. When you use Sync or request a review, project notes and review records are stored in your private Google Drive. Google, OpenAI and Anthropic process data through the accounts you connect. Connector permissions may extend beyond the selected folder. Any backups you configure follow your own settings.

Use a dedicated account or the narrowest connector scope available. Folder checks in the prompts do not restrict the provider's actual account permissions. If an app cannot confirm private ownership or requires permissions you do not accept, stop. A scheduled job may have different access from a chat.

The setup page has no external assets, analytics or network requests. It embeds your folder ID in four local files. Installing them shares that configuration with the respective assistant provider. Drive stores the working records. Both assistant providers may process those records under your account settings. File names and model labels are not proof of authorship.

Only use deliberately shareable text. Do not include production secrets, customer files, regulated data or private chats. A malicious file may attempt to redirect an assistant. Keep the folder private, restrict each task to Drive, disable automatic external actions and inspect the first few runs. Treat reviews as suggestions.

For unexpected access, remove the project instructions, disable the skill in both apps, pause any scheduled tasks and review connector grants and Drive sharing before resuming. Disabling Relay does not erase stored documents or provider history.

Report security problems privately to hello@oyeah.it with a minimal fictional reproduction. Never post account links, generated files, real prompts, tokens or logs in public issues.

## Optional local scripts

The Mac launcher runs installed CLIs under your user account. Check the executable paths and sign in independently. Use only material authorized for each provider. Exchange shares both drafts with both providers. This is separate from Drive and can use subscription quota. Treat all generated files as private. Never commit run directories. The scripts do not install a daemon, change global agent permissions, execute model answers or publish results. Read [local boundaries](local/README.md#boundaries) before testing.
