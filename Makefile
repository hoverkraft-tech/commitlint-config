SHELL := /bin/bash

.PHONY: setup test lint

setup: ## Install locked dependencies
	npm ci --ignore-scripts

test: ## Run policy tests
	npm test

lint: ## Run the shared Super-Linter image
	docker build --build-arg UID=$(shell id -u) --build-arg GID=$(shell id -g) --tag commitlint-config-linter:local .
	docker run --rm --volume "$(CURDIR):/workspace" --env DEFAULT_WORKSPACE=/workspace --env CREATE_LOG_FILE=false commitlint-config-linter:local
