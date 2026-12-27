# Contributing

Use a separate branch and fictional cases. Describe the affected app, expected stage and actual stage. Include only synthetic text. Keep generated configurations and real screenshots out of public issues and commits.

Run `node tests/check.mjs`. Open setup.html offline and verify that both a folder link and a bare ID work. Test an invalid URL, inspect the three outputs and verify role labels. For protocol changes, test each direction in an isolated folder and report which steps were scheduled or manual. Include a cancellation and a duplicate case. Update both guides if installation changes.

Please keep setup dependency-free. Do not add analytics, credential collection or automatic changes to project files.
