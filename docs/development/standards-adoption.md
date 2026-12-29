# Product validation and optional standards

This product owns its Make entrypoints, validation workflows and package
candidate checks. `make ci`, `make lint`, `make test` and the `node-*` targets
run product-owned commands without an upstream repository registration,
foundation checkout or privileged callback. The hosted Validation workflow
covers the supported Node versions, Python reference and browser lifecycle.
The Product policy workflow checks the product-owned workflow and Make contracts.

The product may choose published foundation capabilities in the future. No
generic published integration is currently configured or claimed as verified;
adding one should use a public, independently selectable interface and must not
register this repository upstream.

Package publication is disabled. The manual package-candidate workflow creates
and qualifies artifacts without publishing them. See the
[release procedure](release.md) for the separate requirements before any future
publication decision.
