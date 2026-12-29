# Shared standards adoption

The repository consumes the exact accepted `bijux/bijux-std` commit recorded in
[the source pin](../../.github/standards/bijux-std.sha). The `node` capability
includes common checks, GitHub governance, neutral Make modules and Node
workspace targets. Documentation, Python and Rust libraries are not installed.
Git, Python and Ruby support development-time standards checks. The independent
reference additionally needs its locked Python environment; shipped package validation runs in JavaScript.

`make ci`, `make lint`, `make test`, `make node-check`, `make node-test` and
`make node-build` use product-owned npm scripts without loading shared Make
modules. The private root owns dependency ordering; core and validator retain
their public package boundaries. `make help` lists the supported Make surface.
The equivalent `make product-check` and `make product-test` targets are available
for focused use. Foundation checks are optional and run only when explicitly selected.

`make bijux-std-checks` is an optional check of the pinned shared library
digests. Product validation does not invoke it or require a registry entry.
The product owns its workflow event checks. The generated GitHub standards
projection remains active during governance handoff and still requires the
historical registered configuration; it is not evidence of independence.

Managed `.bijux/shared/` and generated `.github/` files are refreshed through the
accepted upstream updater and governance generator. Update their checksum
manifest together and verify it before committing. Repository-owned validation
and package-candidate workflows keep product commands and runtime matrices.
Dependency proposals produce a distinct notice; human pull requests run the
required validation. Accepted-PR evidence avoids duplicate push verification.

The canonical npm capability is disabled in accepted configuration. Its workflow
is manual, requires controller admission and an immutable successful package
candidate, and has a protected `npm-publication` environment. Adoption is not a
publication receipt or proof of npm namespace control. See the
[release procedure](release.md) for the separate owner and release prerequisites.
