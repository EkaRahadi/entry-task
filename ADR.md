# Architectural Decision Records (ADRs)

## ADR-01: React Component Paradigm
* **Context:** Need a standardized way to build UI components that ensures high performance and maintainability.
* **Decision:** We will exclusively use React Functional Components with Hooks. Class components are strictly prohibited.
* **Consequences:** Cleaner syntax, easier state management abstraction, and alignment with modern React standards.

## ADR-02: Hybrid API Architecture
* **Context:** The application requires different interaction paradigms for different modules (Auth vs Content).
* **Decision:** We will use an RPC (Remote Procedure Call) style for Authentication and Profile tasks. We will use a standard RESTful approach for the Blog CRUD operations.
* **Consequences:** Developers must context-switch between API design philosophies depending on the feature they are building.

## ADR-03: JSON Data Type Avoidance
* **Context:** MySQL support for native JSON datatypes is uneven across older versions and can complicate migrations.
* **Decision:** We will avoid MySQL's native JSON data type. Any complex structures will be stringified at the application layer and stored in standard text columns.
* **Consequences:** Requires manual serialization/deserialization in Django when reading or writing complex objects.

## ADR-04: JWT Authentication
* **Context:** The application needs a stateless way to verify users across the RPC and REST APIs without repeatedly sending credentials.
* **Decision:** We will use JSON Web Tokens (JWT) passed via the `Authorization` header.
* **Consequences:** The frontend must manage token storage (via Redux-persist) securely, and the backend must decode and validate the token on every protected request.

## ADR-05: Object Storage for Media
* **Context:** Blog posts strictly require an image, which should not be stored directly in the relational database or local filesystem of the application server.
* **Decision:** We will use a MinIO instance via the `boto3` library to simulate an S3-compatible object storage environment for local development.
* **Consequences:** Adds an external service dependency for local development. The database will only store the URL/path to the image, not the binary data.

## ADR-06: Database-Level Foreign Key Constraints
* **Context:** The production database environment restricts the use of `REFERENCE` privileges to optimize for write performance, sharding, and seamless schema migrations.
* **Decision:** We will define data relationships in the Django models using standard `models.ForeignKey` and `models.OneToOneField`, but we will explicitly set `db_constraint=False` on all of them.
* **Consequences:** The database schema will create standard indexed integer columns rather than actual foreign keys. The Django ORM will still provide helpful reverse-lookups and relational syntax, but the database itself will not enforce referential integrity. As a result, the application layer must carefully handle orphaned records and cascading deletes.
