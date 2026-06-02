# WorkspaceHub Local Setup Guide

Follow these simple steps to get WorkspaceHub running on your local machine for development or personal use.

## Requirements

- Node.js (v18 or higher)
- PocketBase (v0.30.4)

## Installation

### 1. Download and Extract
Clone or download the repository to your local machine.

```bash
git clone https://github.com/your-username/workspacehub.git
cd workspacehub
```

### 2. Set Up PocketBase (Backend)
WorkspaceHub uses PocketBase as its backend database and API layer.

1. Download the appropriate PocketBase executable for your OS (Windows, macOS, or Linux) from the [PocketBase Releases](https://github.com/pocketbase/pocketbase/releases/tag/v0.30.4).
2. Extract the `pocketbase` executable into the `pocketbase/` directory (or the root directory).
3. Run the database migrations to set up the schema:
   ```bash
   ./pocketbase migrate --dir ./pb_data --migrationsDir ./pocketbase/pb_migrations
   ```
4. Start the PocketBase server:
   ```bash
   ./pocketbase serve --dir ./pb_data --migrationsDir ./pocketbase/pb_migrations
   ```
   *(PocketBase will now run on `http://127.0.0.1:8090`)*

### 3. Set Up Jobs Service
The background jobs service handles fetching RSS feeds and monitoring.

1. Open a new terminal and navigate to the `jobs` directory:
   ```bash
   cd jobs
   npm install
   ```
2. Start the jobs service:
   ```bash
   npm run dev
   ```

### 4. Set Up the Next.js Frontend
Now, set up the main WorkspaceHub application.

1. Open a new terminal and navigate to the root of the repository.
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Set your environment variables. Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_PB_URL=http://127.0.0.1:8090
   NEXT_PUBLIC_APP_URL=http://127.0.0.1:3000
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

You can now open your browser and navigate to `http://localhost:3000` to start using WorkspaceHub!
