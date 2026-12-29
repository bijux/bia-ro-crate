.PHONY: help ci ci-pr ci-fast lint test node-install node-build node-check node-test product-environment product-build product-types product-check product-test app-build app-check app-config-check app-dev-config-check app-test app-test-browser app-browser-install app-reference-backup-check app-dev app-stop app-serve docs-build docs-serve

PLAYWRIGHT_BROWSERS_PATH ?= $(CURDIR)/artifacts/playwright
export NPM_CONFIG_CACHE ?= $(CURDIR)/artifacts/cache/npm
export NPM_CONFIG_LOGS_DIR ?= $(CURDIR)/artifacts/logs/npm
export TMPDIR ?= $(CURDIR)/artifacts/work

help:
	@printf '%s\n' 'Product checks: make ci, make lint, make test' \
		'Workspace: make node-install, make node-build, make node-check, make node-test' \
		'Optional foundation checks: make bijux-std-checks, make bijux-standard-check'

ci ci-pr ci-fast: product-check
	+$(MAKE) --no-print-directory product-test
lint node-check: product-check
test node-test: product-test
node-build: product-build

product-environment:
	@mkdir -p "$(TMPDIR)" "$(NPM_CONFIG_CACHE)" "$(NPM_CONFIG_LOGS_DIR)"

node-install product-build product-types product-test app-config-check app-dev-config-check app-browser-install app-stop docs-build docs-serve: | product-environment

node-install:
	npm ci

product-build:
	npm run build

product-types:
	npm run check:types

product-check: product-build
	npm run check:workspace
	npm run check:types

product-test:
	npm test

app-build: product-build
	npm run build --workspace @bijux/ro-crate-web

app-check: product-build
	npm run check --workspace @bijux/ro-crate-web

app-config-check:
	node --import tsx apps/web/config-check.mts

app-dev-config-check:
	node --import tsx apps/web/config-check.mts --development

app-test: product-build
	npm test --workspace @bijux/ro-crate-web

app-reference-backup-check: product-build
	npm run test:local-backup --workspace @bijux/ro-crate-web

app-browser-install:
	PLAYWRIGHT_BROWSERS_PATH="$(PLAYWRIGHT_BROWSERS_PATH)" npm exec -- playwright install chromium

app-test-browser: app-build
	PLAYWRIGHT_BROWSERS_PATH="$(PLAYWRIGHT_BROWSERS_PATH)" npm run test:e2e --workspace @bijux/ro-crate-web

app-dev: product-build
	npm run dev --workspace @bijux/ro-crate-web

app-serve: app-build
	node artifacts/web/dist/server/entry.mjs

app-stop:
	npm run dev --workspace @bijux/ro-crate-web -- stop

docs-build:
	npm run docs:build

docs-serve:
	npm run docs:serve
