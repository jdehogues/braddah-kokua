# Release workflow

## Development

Use topic branches off main for fixes and features. Open a pull request with a changelog entry and validation evidence. The website check runs on pushes to main and pull requests. Publish the public site from main /docs via GitHub Pages. Release candidates and their ZIP files live in private local storage.

## Stable plugin releases

Use SemVer. Increment patch for backward-compatible corrections, minor for backward-compatible features, and major for breaking changes to the workflow, format, or architecture. Keep the version in both manifests and the changelog synchronized.

1. Freeze the candidate and run every fictional DPR regression in a clean ChatGPT conversation. Save test evidence privately, including device, plan, version, and date. Recheck standalone Free installation, invocation, and completion on desktop and mobile. Verify public listing availability without an employer workspace or manual end-user ZIP install.
2. Check the archive inventory and both manifests, media, version, and SHA-256. Validate with the target OpenAI portal when authorized. Use HTTPS site and support links and publish legal pages after approval. Guard release materials against project details, employer contact details, credentials, and private skill source.
3. Confirm developer identity and skills-only publisher eligibility. Prepare the listing, release notes, country targeting and other required portal fields. Obtain explicit approval for legal attestations, public review, and publication. Use the existing listing and its stable plugin name for updates.
4. Create an annotated vMAJOR.MINOR.PATCH tag on the corresponding main commit after sign-off. The tag workflow checks the public tree and version entry. Publish GitHub release notes after directory availability is confirmed. Keep the candidate ZIP and checksum in private local release storage.
5. Check the resulting listing and Free-account experience again after publication. If a release regresses, record which version is affected, stop promoting it, and use the previous known-good source to build a forward patch. Confirm the portal's available update or withdrawal actions. For a site regression, revert the affected commit on main and verify the redeploy. Preserve historical tags.

See [OpenAI's submission and update process](https://developers.openai.com/plugins/deploy/submission).
