## Frontend User Stories

**FE-STORY-01: User Authentication Interface**
**As a** visitor, **I want to** register, log in, and log out using a secure interface **so that** I can access my personalized dashboard.
* **Acceptance Criteria:**
  * Implement forms for Registration and Login using Material UI (MUI).
  * Ensure all React components are built as functional components using Hooks (strict no-class rule).
  * Integrate with the backend RPC-style APIs (`POST` requests).

**FE-STORY-02: JWT Session Management & Persistence**
**As a** registered user, **I want to** remain logged in across page reloads **so that** I don't have to re-enter my credentials.
* **Acceptance Criteria:**
  * Implement Redux Toolkit (RTK) for state management.
  * Use `redux-persist` to store the JWT locally.
  * Attach the JWT to the `Authorization` header (e.g., `Bearer <token>`) for all subsequent API requests.

**FE-STORY-03: Profile Management**
**As a** logged-in user, **I want to** view and edit my profile details **so that** my information stays up to date.
* **Acceptance Criteria:**
  * Create a profile page routing via `react-router-dom`.
  * Fetch and update profile data using RPC-style endpoints with the JWT header.

**FE-STORY-04: Blog Creation & Listing with Images**
**As a** user, **I want to** create blog posts with a required image, and view a list of posts **so that** I can share and engage with rich content.
* **Acceptance Criteria:**
  * Include a file upload input in the blog creation form to accept one required image.
  * Consume the RESTful Blog APIs for CRUD operations.
  * Display blog feeds (including the uploaded image) using standard MUI lists or cards.

**FE-STORY-05: Admin Content Moderation**
**As an** Admin user, **I want to** be able to hide specific blog posts **so that** inappropriate content is not visible to the public.
* **Acceptance Criteria:**
  * Conditionally render "Hide" buttons on the frontend if the user's Redux state indicates they are an admin (`is_superuser: true`).
  * Trigger the backend RESTful update endpoint to toggle blog visibility.
