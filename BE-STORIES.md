## Backend User Stories

**BE-STORY-01: RPC Authentication Endpoints (JWT)**
**As a** frontend client, **I want to** call RPC-style endpoints to register, login, and logout **so that** users can securely access the system.
* **Acceptance Criteria:**
  * Create endpoints specifically designed as actions (e.g., `/api/login`, `/api/register`).
  * Generate and return a valid JWT upon successful login.

**BE-STORY-02: RPC Profile Management**
**As a** frontend client, **I want to** fetch and update user profile data via RPC endpoints **so that** profile state is maintained centrally.
* **Acceptance Criteria:**
  * Validate the incoming JWT in the `Authorization` header before returning or mutating user data.

**BE-STORY-03: RESTful Blog API**
**As a** frontend client, **I want to** perform CRUD operations on blog posts using a RESTful structure **so that** standard resource management is maintained.
* **Acceptance Criteria:**
  * Create endpoints (`GET`, `POST`, `PUT`, `DELETE`) for Blog resources.
  * Ensure the blog creation endpoint enforces the inclusion of a media file (image) and stores its S3/MinIO URL.

**BE-STORY-04: Custom ORM Text Field**
**As a** backend developer, **I want to** implement a custom Django field for blog content **so that** it correctly maps to standard MySQL text types instead of relying on Django's default behavior.
* **Acceptance Criteria:**
  * Subclass `models.Field` to map directly to a specific MySQL string type, completely avoiding MySQL's JSON types.

**BE-STORY-05: Superuser Role Verification & Blog Hiding**
**As a** system admin, **I want to** ensure that only users with the `is_superuser` flag can hide a blog post **so that** moderation powers are restricted.
* **Acceptance Criteria:**
  * Check the `is_superuser` attribute on the requesting user during the specific blog update endpoint.
  * Return a `403 Forbidden` if a standard user attempts to hide a post.

**BE-STORY-06: Middleware Implementation**
**As a** system operator, **I want to** capture logs and standard request data globally **so that** I can monitor and debug the application.
* **Acceptance Criteria:**
  * Create a custom Logging Middleware.
  * Create at least 1-2 additional custom middlewares (e.g., Request Timing, Exception Handling).

**BE-STORY-07: S3/MinIO Integration for Blog Images**
**As a** user, **I want to** upload a required image for my blog post **so that** my content is visually engaging.
* **Acceptance Criteria:**
  * Configure `boto3` to communicate with a local MinIO instance.
  * Process incoming image files from the blog creation request, upload them to MinIO, and save the resulting URL to the blog record in the database.
