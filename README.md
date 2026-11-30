# License

LARIc® is released as open-source software under the European Union Public Licence (EUPL), version 1.2.

Copyright and Intellectual Propperty © Cs Up Optimalisatie met Digitalisatie B.V. Jeroen den Hollander

The full licence text is available in the LICENSE file.
The software is made available under the terms and conditions of the EUPL 1.2. The full licence text is provided in the LICENSE file. https://github.com/Cs-Up/laric/blob/main/eupl_v1.2_0.pdf 

## Legal Document Analysis Platform SaaS application

A Laravel-based SaaS application for legal document analysis, built on the [SaaSykit](https://saasykit.com) framework. This platform enables users to scrape, annotate, and analyze Dutch court rulings using AI-powered classification and interactive data visualization. A license is needed on for this project. Pull 3bd90e3075f227adce0b01ee4eb880e3d10af8ac from the saasykit github project into this laric.

## Overview

This application extends the SaaSykit SaaS starter kit with specialized functionality for legal document management and AI-powered annotation. It combines subscription-based multi-tenancy with advanced document processing capabilities, providing workspaces where teams can collaboratively analyze legal documents.

The platform is designed for legal professionals, researchers, and organizations that need to systematically analyze and classify large volumes of Dutch court rulings from rechtspraak.nl.

## Technology Stack

- **Framework**: Laravel (PHP) with TALL Stack (Tailwind CSS, Alpine.js, Laravel, Livewire)
- **Admin Interface**: Filament v3 for both admin and user dashboards
- **Database**: MySQL/PostgreSQL
- **Authentication**: Laravel Sanctum with OAuth support
- **Payment Processing**: Stripe, Paddle, Lemon Squeezy
- **Email Services**: Mailgun, Postmark, Amazon SES
- **Testing**: PHPUnit with Feature and Unit tests
- **Authorization**: Spatie Laravel Permission for role-based access control
- **Queue System**: Laravel Queue for background processing

## Core Features

### Base SaaSykit Features

The application includes all standard SaaSykit functionality, providing a complete SaaS foundation:

- Multi-tenant workspace management with user isolation
- Subscription billing and management with multiple payment providers
- Product and plan configuration with flexible pricing models
- Discount codes and promotional campaigns
- User authentication with email/password and OAuth (Google, GitHub, Facebook, LinkedIn)
- Role-based access control with tenant-specific permissions
- Blog system with categories and media management
- Roadmap feature with user voting
- One-time product purchases
- Invoice generation and management
- SaaS metrics dashboard (MRR, churn rate, ARPU)
- Two-factor authentication
- Phone number verification via Twilio
- Email provider configuration
- Automated testing suite

For comprehensive details on base SaaSykit features, see the [official documentation](https://saasykit.com/docs).

### Custom Legal Platform Features

The application extends SaaSykit with specialized legal document analysis capabilities:

- **Document Scraping**: Automated collection of Dutch court rulings from rechtspraak.nl with configurable filters
- **AI Annotation System**: Intelligent document classification using OpenAI GPT models
- **Interactive Dashboard**: Data visualization with filtering, histograms, and document exploration
- **Custom Filter Builder**: Create annotation prompts with predefined answer options for structured classification
- **Batch Processing**: Queue-based annotation jobs that process documents in the background
- **Data Source Management**: Tenant-specific access control to document collections
- **Document Viewer**: Detailed view of individual court rulings with associated annotations
- **Annotation History**: Track manual, AI-generated, and system annotations with full audit trail

## Architecture

### Application Structure

The application follows Laravel's standard directory structure with additional organization for the SaaS features:

- [app/Models/](app/Models/) - Eloquent models for all business entities
- [app/Services/](app/Services/) - Business logic layer separating concerns from controllers
- [app/Filament/](app/Filament/) - Filament admin and dashboard panel definitions
- [app/Http/](app/Http/) - Controllers, middleware, and HTTP layer
- [app/Livewire/](app/Livewire/) - Livewire components for reactive interfaces
- [app/Policies/](app/Policies/) - Authorization policies
- [app/Jobs/](app/Jobs/) - Background job definitions
- [app/Events/](app/Events/) and [app/Listeners/](app/Listeners/) - Event-driven architecture
- [resources/views/](resources/views/) - Blade templates
- [database/migrations/](database/migrations/) - Database schema definitions
- [routes/](routes/) - Application routing
- [tests/](tests/) - Automated test suite

### User Dashboard

The user dashboard is built with Filament and provides workspace members with tools to manage their documents and annotations. Access is available at `/dashboard` with tenant context.

#### Dashboard Pages

- **Dashboard** ([app/Filament/Dashboard/Pages/Dashboard.php](app/Filament/Dashboard/Pages/Dashboard.php)) - Interactive visualization dashboard with document filtering, histogram views, and annotation statistics
- **VragenCreeren** ([app/Filament/Dashboard/Pages/VragenCreeren.php](app/Filament/Dashboard/Pages/VragenCreeren.php)) - Filter creation interface for building custom annotation prompts with structured answer options
- **Settings** ([app/Filament/Dashboard/Pages/Settings.php](app/Filament/Dashboard/Pages/Settings.php)) - User profile and preference management
- **Team** ([app/Filament/Dashboard/Pages/Team.php](app/Filament/Dashboard/Pages/Team.php)) - Workspace member management and role assignment
- **TenantSettings** ([app/Filament/Dashboard/Pages/TenantSettings.php](app/Filament/Dashboard/Pages/TenantSettings.php)) - Workspace configuration and settings
- **TwoFactorAuth** ([app/Filament/Dashboard/Pages/TwoFactorAuth/](app/Filament/Dashboard/Pages/TwoFactorAuth/)) - Two-factor authentication setup and management
- **Help** ([app/Filament/Dashboard/Pages/Help.php](app/Filament/Dashboard/Pages/Help.php)) - User assistance and documentation

#### Dashboard Resources

- **Subscriptions** ([app/Filament/Dashboard/Resources/Subscriptions/](app/Filament/Dashboard/Resources/Subscriptions/)) - View and manage workspace subscriptions, upgrade/downgrade plans
- **Orders** ([app/Filament/Dashboard/Resources/Orders/](app/Filament/Dashboard/Resources/Orders/)) - Purchase history for one-time products
- **Transactions** ([app/Filament/Dashboard/Resources/Transactions/](app/Filament/Dashboard/Resources/Transactions/)) - Payment transaction history
- **Invitations** ([app/Filament/Dashboard/Resources/Invitations/](app/Filament/Dashboard/Resources/Invitations/)) - Invite new members to workspace with role assignment
- **Roles** ([app/Filament/Dashboard/Resources/Roles/](app/Filament/Dashboard/Resources/Roles/)) - Manage workspace-specific roles and permissions (if enabled)

#### User Dashboard Features

- Workspace (tenant) switching for users belonging to multiple organizations
- Profile management with address information
- Notification center for system announcements
- Real-time updates via broadcasting
- Role-based access control within workspaces
- Responsive interface optimized for desktop and mobile

### Admin Dashboard

The admin dashboard provides platform administrators with comprehensive control over all aspects of the SaaS application. Access is restricted to users with the admin flag at `/admin`.

#### Admin Pages

- **Dashboard** ([app/Filament/Admin/Pages/Dashboard.php](app/Filament/Admin/Pages/Dashboard.php)) - SaaS metrics overview with revenue charts, MRR, churn rate, ARPU, and subscription conversion statistics
- **GeneralSettings** ([app/Filament/Admin/Pages/GeneralSettings.php](app/Filament/Admin/Pages/GeneralSettings.php)) - Application configuration and branding
- **TenancySettings** ([app/Filament/Admin/Pages/TenancySettings.php](app/Filament/Admin/Pages/TenancySettings.php)) - Multi-tenancy behavior configuration
- **InvoiceSettings** ([app/Filament/Admin/Pages/InvoiceSettings.php](app/Filament/Admin/Pages/InvoiceSettings.php)) - Invoice template and branding customization
- **OpenGraphImageSettings** ([app/Filament/Admin/Pages/OpenGraphImageSettings.php](app/Filament/Admin/Pages/OpenGraphImageSettings.php)) - SEO and social media preview configuration
- **DocumentScraping** ([app/Filament/Admin/Pages/DocumentScraping.php](app/Filament/Admin/Pages/DocumentScraping.php)) - Interface for scraping Dutch court rulings from rechtspraak.nl with date range and court type filters
- **LLMAnnotation** ([app/Filament/Admin/Pages/LLMAnnotation.php](app/Filament/Admin/Pages/LLMAnnotation.php)) - AI annotation job creation and management interface

#### Admin Resources

**Revenue Management**
- **Subscriptions** ([app/Filament/Admin/Resources/Subscriptions/](app/Filament/Admin/Resources/Subscriptions/)) - Manage all customer subscriptions, change plans, sync with payment providers
- **Transactions** ([app/Filament/Admin/Resources/Transactions/](app/Filament/Admin/Resources/Transactions/)) - View all payment transactions with detailed history
- **Orders** ([app/Filament/Admin/Resources/Orders/](app/Filament/Admin/Resources/Orders/)) - One-time product orders and fulfillment

**Products and Pricing**
- **Products** ([app/Filament/Admin/Resources/Products/](app/Filament/Admin/Resources/Products/)) - SaaS product definitions with features and metadata
- **Plans** ([app/Filament/Admin/Resources/Plans/](app/Filament/Admin/Resources/Plans/)) - Subscription plans with pricing tiers, billing intervals, and trial periods
- **Discounts** ([app/Filament/Admin/Resources/Discounts/](app/Filament/Admin/Resources/Discounts/)) - Discount codes and promotional campaigns
- **OneTimeProducts** ([app/Filament/Admin/Resources/OneTimeProducts/](app/Filament/Admin/Resources/OneTimeProducts/)) - Single purchase items

**Users and Access**
- **Users** ([app/Filament/Admin/Resources/Users/](app/Filament/Admin/Resources/Users/)) - User management with notes, roles, and last activity tracking
- **Tenants** ([app/Filament/Admin/Resources/Tenants/](app/Filament/Admin/Resources/Tenants/)) - Workspace management with user assignments
- **Roles** ([app/Filament/Admin/Resources/Roles/](app/Filament/Admin/Resources/Roles/)) - Global and tenant-specific role management

**Payment and Communication**
- **PaymentProviders** ([app/Filament/Admin/Resources/PaymentProviders/](app/Filament/Admin/Resources/PaymentProviders/)) - Stripe, Paddle, Lemon Squeezy configuration
- **EmailProviders** ([app/Filament/Admin/Resources/EmailProviders/](app/Filament/Admin/Resources/EmailProviders/)) - Email service provider settings
- **VerificationProviders** ([app/Filament/Admin/Resources/VerificationProviders/](app/Filament/Admin/Resources/VerificationProviders/)) - Twilio SMS verification configuration

**Content Management**
- **BlogPosts** ([app/Filament/Admin/Resources/BlogPosts/](app/Filament/Admin/Resources/BlogPosts/)) - Blog content management
- **BlogPostCategories** ([app/Filament/Admin/Resources/BlogPostCategories/](app/Filament/Admin/Resources/BlogPostCategories/)) - Blog category organization
- **RoadmapItems** ([app/Filament/Admin/Resources/RoadmapItems/](app/Filament/Admin/Resources/RoadmapItems/)) - Product roadmap with user voting
- **Announcements** ([app/Filament/Admin/Resources/Announcements/](app/Filament/Admin/Resources/Announcements/)) - System-wide or targeted announcements

**OAuth Integration**
- **OauthLoginProviders** ([app/Filament/Admin/Resources/OauthLoginProviders/](app/Filament/Admin/Resources/OauthLoginProviders/)) - Social login provider configuration

**Legal Platform Management**
- **Documents** ([app/Filament/Admin/Resources/Documents/](app/Filament/Admin/Resources/Documents/)) - Court ruling document management
- **AnnotationJobs** ([app/Filament/Admin/Resources/AnnotationJobs/](app/Filament/Admin/Resources/AnnotationJobs/)) - AI annotation job monitoring and management
- **PromptResource** ([app/Filament/Admin/Resources/PromptResource.php](app/Filament/Admin/Resources/PromptResource.php)) - Annotation prompt and filter management

#### Admin Dashboard Widgets

The admin dashboard includes various widgets for real-time SaaS metrics visualization, tracking monthly recurring revenue, total revenue, churn rate, average revenue per user, and subscription conversion rates.

## Database Schema

The application uses a comprehensive relational database schema organized into several functional domains.

### Users and Authentication

Core tables for user management and authentication:

- `users` - User accounts with admin flags, phone verification, and activity tracking
- `password_reset_tokens` - Password reset functionality
- `personal_access_tokens` - API authentication tokens
- `two_factor_authentications` - Two-factor authentication settings
- `oauth_login_providers` - Social login provider configurations

**Key Relationships**: Users belong to multiple tenants through pivot table, have subscriptions and orders, manage roadmap votes.

### Multi-Tenancy

Tables supporting workspace isolation and collaboration:

- `tenants` - Workspace definitions with unique identifiers and ownership
- `tenant_user` - Many-to-many relationship between users and workspaces with role assignments
- `invitations` - Workspace invitations with email, role, expiration, and status tracking

**Key Relationships**: Tenants have many users through pivot, own subscriptions and orders, manage workspace-specific data sources and annotation jobs.

### Roles and Permissions

Spatie Laravel Permission tables for authorization:

- `roles` - User roles with support for both global and tenant-specific roles
- `permissions` - Granular permission definitions
- `model_has_roles` - User-role assignments
- `model_has_permissions` - Direct user permission assignments
- `role_has_permissions` - Role-permission mappings

**Key Relationships**: Roles can be tenant-specific, users have multiple roles across different tenants, permissions cascade through role assignments.

### Products and Subscriptions

Flexible subscription management system:

- `products` - SaaS product definitions with features and metadata
- `plans` - Subscription plans with billing intervals, trial settings, and user limits
- `plan_prices` - Multi-currency pricing for plans
- `intervals` - Billing period definitions (monthly, yearly, etc.)
- `currencies` - Supported currencies for international pricing
- `plan_meters` - Usage-based billing meter definitions
- `subscriptions` - Active and historical subscriptions with payment provider integration
- `subscription_versions` - Complete subscription change history
- `subscription_discounts` - Applied discounts to subscriptions
- `subscription_usage` - Usage tracking for metered billing
- `user_subscription_trials` - Trial period tracking per user per plan

**Key Relationships**: Plans belong to products and intervals, have many prices across currencies. Subscriptions belong to users and tenants, reference plans and payment providers, track usage for metered plans.

### Payment Processing

Payment provider integration and transaction tracking:

- `payment_providers` - Gateway configurations for Stripe, Paddle, Lemon Squeezy
- `plan_payment_provider_data` - Provider-specific plan metadata
- `plan_price_payment_provider_data` - External price identifiers
- `user_stripe_data` - Stripe customer identifiers
- `transactions` - Payment transaction records with versioning
- `transaction_versions` - Transaction change history
- `discount_payment_provider_data` - Provider discount synchronization

**Key Relationships**: Payment providers link to plans and subscriptions, transactions belong to subscriptions and track payment provider responses.

### One-Time Products

Single purchase functionality:

- `one_time_products` - Product definitions for single purchases
- `one_time_product_prices` - Multi-currency pricing
- `one_time_product_payment_provider_data` - Provider integration data
- `orders` - Purchase orders with line items
- `order_items` - Individual items in orders
- `order_discounts` - Discounts applied to orders

**Key Relationships**: Orders belong to users and tenants, contain multiple order items referencing one-time products.

### Discounts

Promotional discount system:

- `discounts` - Discount definitions with amounts, types, and validity periods
- `discount_codes` - Redemption codes with usage tracking
- `discount_code_redemptions` - Redemption audit trail
- `discount_plans` - Plan-specific discount associations
- `discount_one_time_product` - Product-specific discount associations

**Key Relationships**: Discounts apply to both subscriptions and one-time products through association tables, tracked through redemption records.

### Content Management

Blog and feature roadmap:

- `blog_posts` - Blog content with categories and media
- `blog_post_categories` - Blog organization
- `media` - File uploads managed by Laravel Media Library
- `roadmap_items` - Feature requests and roadmap planning
- `roadmap_item_user_upvotes` - User voting on features

**Key Relationships**: Blog posts belong to categories and have attached media, roadmap items collect user votes through pivot table.

### System Configuration

Dynamic application settings:

- `configs` - Key-value configuration storage
- `user_parameters` - User-specific settings
- `email_providers` - Email service configurations
- `verification_providers` - SMS verification service settings
- `announcements` - System-wide or targeted announcements
- `addresses` - User and tenant address information
- `invoices` - Generated invoice records
- `metrics` - SaaS metric definitions
- `metric_data` - Time-series metric values

### Legal Document Platform

Custom tables for document management and annotation:

- `data_sources` - Document collection definitions
- `data_source_tenant` - Tenant access control to data sources
- `documents` - Court rulings with title, ruling date, ECLI code, and full text
- `prompts` - Annotation questions created by tenants
- `prompt_values` - Predefined answer options for prompts
- `prompt_sets` - Collections of related prompts
- `annotation_jobs` - Batch annotation tasks with status and progress tracking
- `annotation_job_documents` - Documents included in annotation jobs
- `annotation_attributes` - Annotation dimensions for classification
- `annotation_values` - Possible annotation values
- `annotations` - Individual document annotations with origin tracking (manual, AI, or system)

**Key Relationships**: Documents belong to data sources and have many annotations. Annotation jobs belong to tenants, reference prompts, include many documents, and generate annotations. Annotations link documents to attribute-value pairs and track their origin.

### Background Processing

Queue management:

- `jobs` - Laravel queue job records
- `failed_jobs` - Failed job tracking and retry logic

## Key Models and Business Logic

### User Model

Located at [app/Models/User.php](app/Models/User.php), the User model implements multi-tenancy, Filament authentication, two-factor authentication, and role-based permissions through Spatie.

**Core Relationships**:
- Belongs to many tenants through workspace membership
- Has many subscriptions (both personal and workspace-based)
- Has many orders for one-time purchases
- Has Stripe customer data for payment processing
- Tracks subscription trials and roadmap votes

### Tenant Model

Located at [app/Models/Tenant.php](app/Models/Tenant.php), the Tenant model represents workspaces that isolate data and manage team collaboration.

**Core Relationships**:
- Has many users through workspace membership with roles
- Owns subscriptions (for workspace-based billing)
- Has workspace-specific roles and permissions
- Manages invitations for new members
- Controls access to data sources
- Owns annotation jobs, prompts, and annotations

**Business Logic**: Supports seat-based subscriptions where adding/removing users updates subscription quantity and triggers prorated billing.

### Subscription Model

Located at [app/Models/Subscription.php](app/Models/Subscription.php), the Subscription model handles all subscription lifecycle management with version tracking.

**Core Relationships**:
- Belongs to a user and optionally a tenant
- References a plan with pricing and interval
- Connected to payment provider for external sync
- Has transaction history
- Tracks applied discounts
- Records usage for metered billing

**Business Logic**: Uses versioning trait to maintain complete change history. Supports local (non-payment-provider) subscriptions for manual management, quantity-based billing for seat pricing, and usage-based billing with meters.

### Document Model

Located at [app/Models/Document.php](app/Models/Document.php), the Document model stores Dutch court rulings scraped from rechtspraak.nl.

**Core Relationships**:
- Belongs to a data source
- Included in many annotation jobs
- Has many annotations from various sources

**Business Logic**: Stores full ruling text, metadata (date, ECLI code), and content indication. Access controlled through data source tenant associations.

### AnnotationJob Model

Located at [app/Models/AnnotationJob.php](app/Models/AnnotationJob.php), the AnnotationJob model manages batch AI annotation processing.

**Core Relationships**:
- Belongs to a tenant and user (creator)
- References a prompt for classification questions
- Includes many documents through pivot table
- Generates annotation attributes and values
- Produces many annotations

**Business Logic**: Tracks job status (RECEIVED, RUNNING, FAILED, COMPLETED) and progress fraction. Defines scope (IMMATURE, PREPUBLISHED, PUBLISHED) for filtering documents. Prevents deletion when actively referenced by frontend.

### Annotation Model

Located at [app/Models/Annotation.php](app/Models/Annotation.php), the Annotation model stores individual document classifications.

**Core Relationships**:
- Belongs to a tenant for access control
- References a document being annotated
- Links to annotation job (if AI-generated)
- References attribute and value for structured data
- Maintains history for audit trail

**Business Logic**: Tracks origin (MANUAL, AI, SYSTEM) to distinguish annotation sources. Supports structured classification through attribute-value pairs and free-text suggestions when predefined options don't fit. Maintains history of changes for audit purposes.

## Services and Business Logic

The application separates business logic into dedicated service classes located in [app/Services/](app/Services/).

### Subscription and Billing Services

- **SubscriptionService** ([app/Services/SubscriptionService.php](app/Services/SubscriptionService.php)) - Core subscription lifecycle management including creation, updates, cancellation, and renewal
- **SubscriptionDiscountService** ([app/Services/SubscriptionDiscountService.php](app/Services/SubscriptionDiscountService.php)) - Apply and manage discounts on subscriptions
- **SubscriptionUsageService** ([app/Services/SubscriptionUsageService.php](app/Services/SubscriptionUsageService.php)) - Track and report usage for metered billing
- **TenantSubscriptionService** ([app/Services/TenantSubscriptionService.php](app/Services/TenantSubscriptionService.php)) - Manage workspace-level subscriptions and seat-based billing
- **CheckoutService** ([app/Services/CheckoutService.php](app/Services/CheckoutService.php)) - Orchestrate checkout flow with validation and payment provider integration
- **OrderService** ([app/Services/OrderService.php](app/Services/OrderService.php)) - Handle one-time product purchases
- **TransactionService** ([app/Services/TransactionService.php](app/Services/TransactionService.php)) - Record and track payment transactions
- **InvoiceService** ([app/Services/InvoiceService.php](app/Services/InvoiceService.php)) - Generate invoices for subscriptions and orders

### Payment Provider Services

The application integrates with multiple payment providers through a unified abstraction layer at [app/Services/PaymentProviders/](app/Services/PaymentProviders/).

- **Stripe Provider** - Full Stripe integration including checkout, subscription management, webhooks, and customer portal
- **Paddle Provider** - Paddle Classic and Paddle Billing support with webhook handling
- **LemonSqueezy Provider** - Lemon Squeezy integration for merchant of record billing
- **Offline Provider** - Manual subscription management for local/offline billing

**Integration Strategy**: Each provider implements a common interface, enabling administrators to configure multiple providers and allow customers to choose their preferred payment method. Webhook handlers synchronize subscription status, process payments, and handle lifecycle events.

### Multi-Tenancy Services

- **TenantService** ([app/Services/TenantService.php](app/Services/TenantService.php)) - Workspace management including creation, user invitations, acceptance flow, and member removal
- **TenantCreationService** ([app/Services/TenantCreationService.php](app/Services/TenantCreationService.php)) - Orchestrate workspace creation with initial configuration
- **TenantPermissionService** ([app/Services/TenantPermissionService.php](app/Services/TenantPermissionService.php)) - Manage workspace-specific roles and permissions

**Multi-Tenancy Strategy**: Users can belong to multiple workspaces with different roles in each. Data is strictly isolated by tenant, with explicit data source sharing when needed. Seat-based subscriptions automatically adjust quantity when users join or leave workspaces.

### Document Platform Services

- **DocumentService** ([app/Services/DocumentService.php](app/Services/DocumentService.php)) - Query documents with tenant-based filtering and access control
- **DocumentScrapingService** ([app/Services/DocumentScrapingService.php](app/Services/DocumentScrapingService.php)) - Scrape Dutch court rulings from rechtspraak.nl with configurable date ranges and court type filters
- **AnnotationAggregationService** ([app/Services/AnnotationAggregationService.php](app/Services/AnnotationAggregationService.php)) - Calculate statistics and aggregations across annotations for dashboard visualizations
- **FastApiService** ([app/Services/FastApiService.php](app/Services/FastApiService.php)) - Communicate with external AI services (not actively used in current implementation)

### AI Annotation Strategy

The application implements a sophisticated AI annotation system using OpenAI GPT models. Annotation jobs are processed through Laravel queue workers that coordinate with the AI service.

**Annotation Workflow**:
1. Administrator or user creates an annotation job specifying a prompt (question) and document scope
2. Job is queued for background processing with progress tracking
3. System processes documents in batches, sending each to the AI service
4. AI service executes a multi-stage classification strategy to ensure accurate results
5. Results are persisted as annotations with origin tracking
6. Job status updates in real-time via broadcasting

**Multi-Stage Classification Strategy**:

The AI annotation system uses a three-stage prompting approach to maximize classification accuracy:

**Stage 1 - Reasoning**: The AI is presented with the document text and prompt question along with predefined answer options. It's asked to explain which option best fits the document without making a final classification. This stage captures the AI's reasoning process.

**Stage 2 - Classification**: Using the reasoning from Stage 1, the AI is explicitly asked to classify the document into one of the predefined options. The system includes retry logic (up to 3 attempts) to handle cases where the AI response doesn't match expected format or options.

**Stage 3 - Suggestion Fallback**: If Stage 2 fails to produce a valid classification after retries, the system asks the AI to suggest an alternative answer that better fits the document. This suggestion is stored separately for human review.

This strategy balances automation with quality control, ensuring that documents receive appropriate classifications while flagging edge cases for manual review. The separation of reasoning, classification, and suggestion stages significantly improves accuracy compared to single-stage prompting.

### User and Authentication Services

- **UserService** ([app/Services/UserService.php](app/Services/UserService.php)) - User account management and profile updates
- **LoginService** ([app/Services/LoginService.php](app/Services/LoginService.php)) - Authentication logic and OAuth integration
- **UserVerificationService** ([app/Services/UserVerificationService.php](app/Services/UserVerificationService.php)) - SMS-based phone number verification via Twilio

### Additional Services

- **PlanService** ([app/Services/PlanService.php](app/Services/PlanService.php)) - Plan operations and availability checks
- **OneTimeProductService** ([app/Services/OneTimeProductService.php](app/Services/OneTimeProductService.php)) - One-time product management
- **DiscountService** ([app/Services/DiscountService.php](app/Services/DiscountService.php)) - Discount creation and validation
- **CalculationService** ([app/Services/CalculationService.php](app/Services/CalculationService.php)) - Price calculations with discounts and prorations
- **MetricsService** ([app/Services/MetricsService.php](app/Services/MetricsService.php)) - Calculate SaaS metrics for admin dashboard
- **RoadmapService** ([app/Services/RoadmapService.php](app/Services/RoadmapService.php)) - Feature voting and roadmap management
- **BlogService** ([app/Services/BlogService.php](app/Services/BlogService.php)) - Blog content management
- **AnnouncementService** ([app/Services/AnnouncementService.php](app/Services/AnnouncementService.php)) - System announcement delivery
- **ConfigService** ([app/Services/ConfigService.php](app/Services/ConfigService.php)) - Dynamic configuration management
- **CurrencyService** ([app/Services/CurrencyService.php](app/Services/CurrencyService.php)) - Currency handling and formatting
- **AddressService** ([app/Services/AddressService.php](app/Services/AddressService.php)) - Address management for users and tenants
- **SessionService** ([app/Services/SessionService.php](app/Services/SessionService.php)) - Session utilities and management
- **UserDashboardService** ([app/Services/UserDashboardService.php](app/Services/UserDashboardService.php)) - Dashboard routing and context management

## API Endpoints

The application provides RESTful API endpoints for external integrations and internal AJAX requests.

### Public Endpoints

Located in [routes/api.php](routes/api.php):

- `POST /payments-providers/stripe/webhook` - Stripe webhook handler for subscription events
- `POST /payments-providers/paddle/webhook` - Paddle webhook handler
- `POST /payments-providers/lemon-squeezy/webhook` - Lemon Squeezy webhook handler

### Authenticated API Endpoints

Tenant-scoped endpoints requiring authentication at `/api/dashboard/{tenant}`:

- `GET /start` - Dashboard initialization data including filters and statistics
- `GET /documents` - Paginated document list with filtering
- `GET /documents/{id}` - Single document details with annotations
- `GET /filters` - Available filter options for document queries
- `GET /histogram` - Annotation distribution data for visualizations
- `GET /annotation-jobs` - List of annotation jobs with progress

## Development and Deployment

### Local Development

The easiest way to run the application locally is with Docker. The only requirement is Docker with the Compose plugin (version 2.23 or newer).

```bash
cp .env.example .env   # first time only; the app container also does this if .env is missing
docker compose up
```

This starts four containers:

- **app** serves the application on http://localhost:8080 (the `APP_PORT` in `.env`)
- **queue** processes background jobs such as AI annotation and scraping (the `long` and `default` queues)
- **mysql** runs MySQL 8.4, also reachable from your machine on `127.0.0.1:3306` for a database client
- **mailpit** catches all outgoing email, viewable at http://localhost:8025

When it starts, the app container installs Composer dependencies if `vendor/` is missing, runs any new migrations, and seeds the database the first time. The first start also builds the PHP image, which takes a few minutes.

This only seeds the base data (roles, legal areas and so on), not users. To add the demo users (`admin@svb.nl`, `example@svb.nl` and the same for UWV, IND and Douane, all with password `password`), run this once:

```bash
docker compose exec app php artisan db:seed --class="Database\Seeders\Demo\DemoDatabaseSeeder"
```

Or create just your own admin account with `docker compose exec app php artisan app:create-admin-user`.

Other useful commands:

```bash
docker compose exec app php artisan test   # run the test suite (uses the svb1_testing database)
docker compose run --rm node               # rebuild frontend assets after changing views, CSS or JS
docker compose restart app                 # apply changes to .env
docker compose down -v                     # stop everything and delete the local database
```

Code changes are picked up straight away by both the app and the queue worker. The compiled frontend assets in `public/build` are committed, so Node.js is only needed after changing Tailwind classes, CSS or JavaScript.

Running without Docker also works: install PHP 8.4 or newer, Composer and MySQL 8, point the `DB_*` settings in `.env` at your database, then run `php artisan migrate --seed`, `php artisan serve` and `php artisan queue:work --queue=long,default`.

### Testing

The application includes a comprehensive test suite using PHPUnit, located in [tests/](tests/). Configuration is managed through [phpunit.xml](phpunit.xml).

**Test Coverage**:
- Subscription lifecycle and billing workflows
- Payment provider integration and webhooks
- Multi-tenancy scenarios and data isolation
- Invitation workflows and role management
- Permission enforcement across resources
- Document management and annotation workflows

Run tests using `./vendor/bin/phpunit` or the Artisan test command.

### Production Hosting

The application is hosted on Plesk in production environments. Plesk provides a web hosting control panel with Git integration, SSL management, and automated deployments.

**Deployment**:
- Automated deployments can be configured through the [deploy.php](deploy.php) file using Deployer
- Plesk integration enables Git-based deployments with automatic dependency installation
- Scheduled tasks configured through Laravel's task scheduler
- Redis recommended for production queue and cache performance

**Queue Workers**:

Queue workers are configured as scheduled tasks in Plesk that run every minute. The command processes both long-running and default queue jobs with a maximum execution time of 1 hour:

```
cd /var/www/vhosts/csup.eu/main/beta && /opt/plesk/php/8.4/bin/php artisan queue:work --queue=long,default --stop-when-empty --max-time=3600
```

This configuration ensures:
- Jobs are processed from the `long` queue first, then the `default` queue
- Worker stops when queues are empty, allowing fresh worker processes to start each minute
- Maximum execution time of 3600 seconds (1 hour) prevents hung processes
- Scheduled task frequency handles job processing without requiring supervised daemon processes

**Git Deployment Hooks**:

Plesk is configured with publication tasks that execute automatically when new code is pushed to the GitHub repository. These tasks handle deployment, dependency installation, and database migrations.

**Primary Deployment Task** ([ops/beta/git-sync-beta.sh](ops/beta/git-sync-beta.sh)):

```bash
bash /var/www/vhosts/csup.eu/git-sync/beta/ops/beta/git-sync-beta.sh
```

This script executes on every Git push and performs the following operations:
1. Clears compiled caches and optimizations
2. Installs the exact Composer dependencies from `composer.lock`
3. Runs database migrations automatically
4. Clears and rebuilds all Laravel caches (routes, config, views, events, icons)
5. Optimizes autoloader and application performance
6. Syncs the updated codebase to the production directory using rsync

**Database Reset Task** ([ops/beta/demoseeder.sh](ops/beta/demoseeder.sh)):

```bash
bash /var/www/vhosts/csup.eu/git-sync/beta/ops/beta/demoseeder.sh
```

This script should only be run manually when database structure changes require a fresh start:
- Drops all database tables and recreates the schema
- Seeds the database with demo data using `DemoDatabaseSeeder`
- **Warning**: This command destroys all existing data and should only be executed when deploying major database changes or resetting the beta environment

**Note**: While the application may be compatible with other hosting platforms, Plesk and Laravel Herd are the tested and verified environments. Other hosting configurations have not been thoroughly validated.

### Configuration Files

Key configuration files in [config/](config/):

- [config/services.php](config/services.php) - External service credentials (payment providers, OAuth, Twilio, OpenAI)
- [config/permission.php](config/permission.php) - Role and permission definitions
- [config/app.php](config/app.php) - Application settings and environment
- [config/mail.php](config/mail.php) - Email provider configuration
- [config/database.php](config/database.php) - Database connections
- [config/queue.php](config/queue.php) - Queue driver configuration
- [config/filament.php](config/filament.php) - Filament panel settings

## Security and Permissions

The application implements comprehensive security measures:

- **Authentication**: Multi-factor authentication with two-factor and phone verification options
- **Authorization**: Role-based access control with tenant-specific permission scoping
- **Data Isolation**: Strict tenant-based data separation with explicit sharing controls
- **Payment Security**: PCI-compliant payment processing through certified providers
- **API Security**: Sanctum token-based authentication for API endpoints
- **Input Validation**: Comprehensive form validation and sanitization
- **CSRF Protection**: Laravel's built-in CSRF token validation
- **SQL Injection Prevention**: Eloquent ORM with parameterized queries

### Permission System

The application uses Spatie Laravel Permission for role-based access control with extensions for multi-tenancy:

**Global Permissions**: Platform-wide permissions for administrative functions
**Tenant Permissions**: Workspace-specific permissions for collaboration features

**Key Tenant Permissions**:
- Invite members
- Manage team
- View/create/update/delete subscriptions
- View/create/update/delete orders
- View transactions
- View/create/update/delete documents
- Modify filters and annotations
- Manage workspace roles

Roles can be created dynamically and assigned different permissions based on organizational needs.

## License and Attribution

This application is built on [SaaSykit](https://saasykit.com), a Laravel SaaS starter kit. For detailed information about base SaaSykit features and capabilities, please refer to the [official SaaSykit documentation](https://saasykit.com/docs).

## Additional Documentation

- Installation guide: [docs/installation.md](docs/installation.md)
- Database overview: [docs/database_overview.md](docs/database_overview.md)
