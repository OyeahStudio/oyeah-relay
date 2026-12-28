# Contributing

Use a separate branch and fictional cases. Describe the affected app, expected stage and actual stage. Include only synthetic text. Keep generated configurations and real screenshots out of public issues and commits.

Run `node tests/check.mjs`. Open setup.html offline and verify that both a folder link and a bare ID work. Test an invalid URL, inspect all four outputs, compare the two interface languages and verify role labels. Check that a confirmed change produces a sync note without a case and that repeating it does not produce a duplicate. For protocol changes, test each direction in an isolated folder and report which steps were scheduled or manual. Include a cancellation and a duplicate case. Update both guides if installation changes.

Please keep setup dependency-free. Do not add analytics, credential collection or automatic changes to project files.
