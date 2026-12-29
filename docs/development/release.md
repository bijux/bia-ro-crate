# Package release procedure

The release set is public core 0.1.0 followed by validator 0.1.0, whose core
dependency is exact. The private workspace root is excluded. Package names
`@bijux/ro-crate-core` and `@bijux/ro-crate-validator` remain proposed until
scope control is verified. No package is claimed published by this candidate.

Creator is also a public workspace, currently named `@bijux/ro-crate-creator`
at 0.1.0 with an exact core dependency. It is included in package-candidate
consumer checks, but the current managed publication configuration lists only
core and validator. The candidate manifest contains all three, while the managed
release inspector requires its package list to match exactly. The current
inspector would therefore reject that candidate before publishing any package.
A successful candidate run does not authorize or configure creator publication.
Before publishing, reconcile the accepted publication contract with the intended
registry identities; keep the current publisher disabled until the required
release setup and authorization are complete.

## Freeze and qualify source

Use a clean accepted main commit after all dedicated PRs have merged. Confirm
current-head hosted validation, exact reference source/environment and source
asset hashes. Run live Python/Node differentials, browser corpus, repair/race/
offline/display checks, workload measurements and package consumers. Require
zero unexplained mismatches and zero required-case skips. Snapshot replay is
useful during development but cannot independently establish release parity.

`npm run test:pack` builds workspaces in dependency order, explicitly packs each
public workspace, checks export targets and allowlists, and writes
`artifacts/packages/manifest.json`. It installs those exact archives into clean
consumers for each public workspace, including creator. The applicable scenarios
check ESM, strict TypeScript, Node 22/24, native browsers, bundling, real workers
and the installed validator parity corpus.
The manual **Package candidate** workflow builds these archives once without
publishing them. Source Node 22/24 lanes replay the full ordinary snapshot and
upstream, reserved-type, JSON-LD processing and model-prefix contracts using the
verified asset bundle. Their receipts require exact source-module ownership and every registered
case; both Node receipts are admitted before upload. Installed Node 22/24 consumers,
browser corpus shards and full interaction checks run in parallel against those
exact archives. Source and installed interaction
checks use separate runners. The final artifact requires
every check, complete source/installed browser coverage and archive integrity to
pass; it retains the check receipts with the packages. Capture accepted commit,
source tree, package-lock hash, each
archive SHA-256/integrity, corpus identity and actual check receipts together.
A source or archive change invalidates any affected qualification.

## Publication is disabled

There is no active publishing workflow or foundation publication controller in
this repository. The package-candidate workflow qualifies artifacts without
publishing. A future publisher requires a separately reviewed owner decision,
verified package identities and a source-bound artifact admission procedure.

## Repository ownership changes

Before transferring the repository, confirm the receiving owner accepts it and
has the necessary repository-creation permissions. Review the target owner's
effective branch rules, required checks, Actions permissions, installed apps and
publication-environment protections. Do not assume that a successful workflow
run means a required check is enforced by branch policy. Keep publication
disabled until the receiving owner has reviewed the release authority and the
exact package set.

Review trusted-publisher bindings against the actual owner, repository,
workflow and environment before any future publication. Repository ownership
and npm package ownership are separate decisions.

Git redirects can help existing clones reach a transferred repository; creating
a new repository at the previous location permanently removes those redirects.
GitHub Pages addresses are not redirected by repository transfer. Inventory any
published site or inbound links and agree its destination separately. See
[GitHub's transfer guidance](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)
and [npm's trusted-publisher guidance](https://docs.npmjs.com/trusted-publishers/).

## Registry setup

Confirm actual owner control of the scope and both names; unauthenticated 404
responses prove neither availability nor publish permission. Record the exact
GitHub repository and public visibility. Candidate packing and trusted publishing have separate runtime requirements.
[Official trusted-publisher guidance](https://docs.npmjs.com/trusted-publishers/)
describes GitHub-hosted OIDC and the exact owner/repository/workflow/environment
binding. Publication remains disabled. Before enabling it, an authorized owner
must select and verify the repository, workflow and environment binding; no
trusted-publisher configuration is implied by a repository rename. Public repository/public package trusted publishing automatically
produces provenance; do not invent a provenance receipt for a local pack.

For a package that has no settings yet, an authenticated authorized owner must
establish the first package using a supported bootstrap. Current
[scoped-package guidance](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/)
documents direct public publication with 2FA or suitable granular-token access,
and staged publishing followed by owner 2FA approval. Staging a new name can
itself create a public placeholder, so it is a registry write and requires
release authorization. Do not publish a dummy version to reserve names.
Choose the actual supported bootstrap with the owner before release, then bind
each package to the separately approved publication workflow. Keep credentials out of logs,
source, artifacts and PR descriptions.

## Publish the inspected bytes

There is currently no publisher to dispatch. If an owner separately authorizes
one, it must verify the exact accepted source, checks and qualified archive
digests, then publish only the already inspected core archive with public access. Verify core 0.1.0 registry integrity/availability before
publishing the validator archive. Avoid a second unqualified pack at publish.
Record registry receipts, package versions, archive identities, source tag/SHA
and available provenance. Tags/releases must identify the same qualified source.

If core succeeds but validator fails, the release remains incomplete. Verify
the existing immutable bytes and resume only the missing package after resolving
the failure. Never overwrite/relabel 0.1.0, unpublish to retry or silently bump.

## Verify what users install

In new consumers, install exact public registry versions without local archives,
workspace links or source fallback. Verify core alone, validator's declared core
dependency, ESM/strict TypeScript and the installed browser worker lifecycle.
Run the full same-corpus differential through registry-installed validator and
compare registry integrity with the qualified archives. Record package URLs,
versions, accepted main and provenance verification. Publication is complete
only after these real consumers pass. Candidate artifacts and local green
checks do not satisfy that milestone.
