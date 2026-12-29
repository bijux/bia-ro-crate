BIJUX_STD_CAPABILITIES ?= node
BIJUX_STD_PIN_FILE := .github/standards/bijux-std.sha
BIJUX_STD_REF ?= $(strip $(shell cat "$(BIJUX_STD_PIN_FILE)"))
BIJUX_HELP_TARGETS += bijux-std-checks
BIJUX_HELP_bijux-std-checks := Verify shared libraries against the exact accepted source

.PHONY: bijux-std-checks
bijux-std-checks:
	@BIJUX_STD_REF="$(BIJUX_STD_REF)" BIJUX_STD_CAPABILITIES="$(BIJUX_STD_CAPABILITIES)" \
		BIJUX_STD_REQUIRE_REMOTE_MATCH=1 BIJUX_STD_STRICT_REMOTE=1 \
		bash .bijux/shared/bijux-checks/check-bijux-std.sh
