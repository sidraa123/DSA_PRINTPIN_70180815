# PrintPIN – Smart PIN-Based File Sharing

## Group Members

| No. | Name | Registration No. |
|---:|---|---:|
| 1 | Muhammad Awais | 70181441 |
| 2 | Sidra Azhar | 70180815 |
| 3 | Noreen Nasir | 70180385 |

---


**Share Files, Not Numbers!**

PrintPIN is a web-based file-sharing project designed to let a sender share a file through a PIN instead of exchanging phone numbers or other personal contact details.

A sender uploads a file and shares the generated/provided PIN with the receiver. The receiver uses that PIN to retrieve the associated file-sharing information through the application.

> **Project status:** This documentation describes the project goal and the technologies confirmed by the repository's existing setup notes. A feature or data structure is not claimed as implemented unless it is present in the application source code.

## Benefits

- **No phone-number exchange:** Share a PIN instead of personal contact details.
- **Convenient sharing:** The receiver can use the PIN to find the shared file.
- **Cross-device access:** A deployed web application can be accessed from supported devices with an internet connection.
- **Cloud-connected data:** Upstash Redis provides a hosted Redis REST interface for the application.
- **Simple deployment:** The project is configured for deployment on Vercel.

## Technologies

| Technology / Service | Role |
|---|---|
| Vercel | Deploys and hosts the web application. |
| Redis | Key-value data store used by the application. |
| Upstash Redis | Provides managed Redis access through REST API credentials. |
| Frontend language(s) | Confirm from the source files (for example, HTML, CSS, JavaScript, or TypeScript). The exact language list is not established by the current README. |
| Backend/runtime | Confirm from the source files and Vercel functions. |

## Redis and Upstash

Redis is an in-memory key-value data store. In a PIN-based sharing workflow, a PIN can be used as a lookup key associated with file-sharing information.

Conceptual example:

| Key | Value |
|---|---|
| `PIN:123456` | File-sharing metadata or a storage reference |
| `PIN:654321` | File-sharing metadata or a storage reference |

**Why Redis is useful:**

- Fast key-based lookup.
- Simple key-value data model.
- Supports expiration using TTL (time to live), when the application sets an expiry.
- Upstash provides hosted Redis access, so the application does not need to run a Redis server on the sender's personal computer.

**Important:** Redis is a data store; it does not automatically mean the actual uploaded file bytes are stored inside Redis. The application may store file metadata or a file-storage reference there. The actual file-storage implementation should be checked in the source code.

### Environment variables

The existing project setup notes list these Upstash credentials:

```env
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

Alternative variable names supported by the setup notes:

```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Add the real values in the Vercel project's environment-variable settings. **Never commit secret tokens to GitHub.**

## How the PIN Sharing Workflow Works

1. The sender opens the PrintPIN website.
2. The sender selects and uploads a file.
3. The application creates or assigns a PIN for the sharing request.
4. The sender shares the PIN with the receiver.
5. The receiver enters the PIN on the website.
6. The application looks up the related sharing information.
7. The receiver accesses the file, subject to the application's configured storage and access rules.

## Data Structures and Algorithms (DSA)

The following section distinguishes the confirmed Redis key-value model from possible DSA implementations. It is useful for explaining the design, but Stack, Queue, Tree, and Linked List must only be presented as implemented after they have actually been added to and used by the source code.

### 1. Hash Map / Key-Value Lookup

**Possible use:** Map a PIN to its associated file-sharing information.

```text
PIN -> file metadata / storage reference
```

Redis provides key-value operations that support this lookup pattern. This is the DSA concept most directly related to the confirmed Redis setup.

### 2. Stack (LIFO)

**Possible use:** Keep a recent-operation history, such as the latest uploads or downloads. The last operation added is the first one removed.

Example: `Upload A -> Upload B -> Download C`; the most recent operation is at the top.

### 3. Queue (FIFO)

**Possible use:** Manage pending file-processing jobs in arrival order. The first request added is processed first.

Example: `Request A -> Request B -> Request C`.

### 4. Tree

**Possible use:** Organize files into categories and subcategories.

```text
Files
├── Documents
│   ├── PDF
│   └── Word
├── Images
│   ├── JPG
│   └── PNG
└── Other
```

### 5. Linked List

**Possible use:** Maintain a sequence of recent sharing activities, where each node stores an activity and a link to the next node.

### DSA implementation status

| Concept | Relationship to the current project |
|---|---|
| Redis key-value lookup | Confirmed by the existing repository setup notes. |
| Hash Map concept | Related to PIN-to-information lookup; exact application implementation should be verified in source. |
| Stack | Suggested extension; not confirmed as implemented. |
| Queue | Suggested extension; not confirmed as implemented. |
| Tree | Suggested extension; not confirmed as implemented. |
| Linked List | Suggested extension; not confirmed as implemented. |

## Repository Structure

The current repository documentation confirms the project setup, but the available repository inspection did not expose the complete source-file listing. To avoid documenting folders or filenames that may not exist, the exact directory tree is intentionally not guessed.

When the source tree is available, list the actual folders and files here. For example, a typical Vercel project might contain frontend files, API/serverless functions, package configuration, and deployment configuration; these example folders should not be treated as the actual PrintPIN structure until verified.

## Deployment

The existing setup instructions specify:

1. Deploy the project on Vercel.
2. Add Upstash Redis from the Vercel Storage/Marketplace integration.
3. Ensure the Redis environment variables are available to the deployment.
4. Redeploy the application after connecting Redis.

## Future Improvements

- Implement and demonstrate a Stack for recent operations.
- Implement a Queue for pending upload/download processing.
- Implement a Tree for file categories.
- Implement a Linked List for activity history.
- Add configurable PIN expiration and clear expiry handling.
- Validate file types and file sizes.
- Apply access controls and safe file-download handling.
- Document the actual file-storage provider and retention policy.

## Academic Project Summary

| Item | Description |
|---|---|
| Project | PrintPIN – Smart File Sharing System |
| Subject | Data Structures and Algorithms |
| Problem | Sharing files without exchanging phone numbers |
| Approach | PIN-based file retrieval |
| Confirmed service | Upstash Redis |
| Deployment platform | Vercel |
| DSA topics | Key-value lookup; Stack, Queue, Tree, and Linked List as proposed extensions |

## Conclusion

PrintPIN aims to make file sharing convenient by using a PIN instead of requiring users to exchange phone numbers. Its existing setup notes identify Vercel for deployment and Upstash Redis for cloud-based key-value access. Additional data structures can extend the project and demonstrate practical DSA concepts when they are implemented in the application.

**PrintPIN – Share Files, Not Numbers!**
