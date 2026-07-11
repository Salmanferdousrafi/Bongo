.PHONY: help setup dev build test lint docker-up docker-down k8s-deploy k8s-delete clean

help: ## Show this help message
	@echo "Bongo Super App - Available Commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  [36m%-20s[0m %s
", $$1, $$2}'

setup: ## Initial project setup
	@echo "Setting up Bongo Super App..."
	@pnpm install
	@pnpm build
	@make docker-up
	@echo "Setup complete! Run 'make dev' to start development."

dev: ## Start all services in development mode
	@pnpm dev

build: ## Build all applications and services
	@pnpm build

test: ## Run all tests
	@pnpm test

lint: ## Run linting across all packages
	@pnpm lint

typecheck: ## Run TypeScript type checking
	@pnpm typecheck

format: ## Format all code with Prettier
	@pnpm format

docker-up: ## Start Docker infrastructure
	@docker-compose -f infrastructure/docker-compose.yml up -d

docker-down: ## Stop Docker infrastructure
	@docker-compose -f infrastructure/docker-compose.yml down

docker-build: ## Build all Docker images
	@docker-compose -f infrastructure/docker-compose.yml build

docker-logs: ## View Docker logs
	@docker-compose -f infrastructure/docker-compose.yml logs -f

k8s-deploy: ## Deploy to Kubernetes
	@kubectl apply -f infrastructure/k8s/

k8s-delete: ## Delete Kubernetes resources
	@kubectl delete -f infrastructure/k8s/

k8s-status: ## Check Kubernetes status
	@kubectl get all -n bongo

tf-init: ## Initialize Terraform
	@cd infrastructure/terraform && terraform init

tf-plan: ## Plan Terraform changes
	@cd infrastructure/terraform && terraform plan

tf-apply: ## Apply Terraform changes
	@cd infrastructure/terraform && terraform apply

tf-destroy: ## Destroy Terraform infrastructure
	@cd infrastructure/terraform && terraform destroy

db-migrate: ## Run database migrations
	@pnpm db:migrate

db-seed: ## Seed database with test data
	@pnpm db:seed

clean: ## Clean build artifacts and dependencies
	@rm -rf node_modules
	@rm -rf apps/*/node_modules
	@rm -rf packages/*/node_modules
	@rm -rf services/*/node_modules
	@rm -rf apps/*/.next
	@rm -rf packages/*/dist
	@rm -rf services/*/dist
	@echo "Clean complete!"
