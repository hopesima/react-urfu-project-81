.PHONY: install build lint lint-fix test test-coverage typecheck

install:
	npm ci

build:
	npm run build

lint:
	npm run lint

lint-fix:
	npm run lint-fix

test:
	npm run test

test-coverage:
	npm run test-coverage

typecheck:
	npm run typecheck