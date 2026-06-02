# <img src="./public/workspacehub-icon.svg" alt="WorkspaceHub icon" width="32" /> WorkspaceHub

**Organize your tools, resources, and links in one place.**

WorkspaceHub is a modern personal and team dashboard that helps users organize links, resources, bookmarks, collections, and frequently used tools from a single interface. Built for productivity, it acts as the home base for your digital workflow.

## Overview
WorkspaceHub is designed to be a clean, minimal, and highly customizable dashboard. It replaces the need for cluttered browser bookmarks or complex start pages by providing an intuitive GUI where you can easily organize everything you need to stay productive.

## Features
- **Collections & Organization**: Group related links, tools, and resources together in dedicated spaces.
- **Widgets & Customization**: Modular blocks on the dashboard that show key info or actions at a glance. Customize and move them exactly where you need them.
- **Smart Search**: Hit `Ctrl+K` from your dashboard to quickly search your links, collections, and external engines.
- **Personalization**: Customize wallpapers and visual layouts directly via the UI.
- **Built-in Authentication**: Simple and secure login process out-of-the-box.
- **RSS News Reader**: Stay on top of your favorite feeds directly from your dashboard.

## Screenshots
*(Add screenshots of your application here)*
- Dashboard View
- Collections View
- Search Interface
- Settings Layout

## Tech Stack
- **Frontend**: Next.js, React, Tailwind CSS
- **Backend / Database**: PocketBase (SQLite)

## Requirements
To run WorkspaceHub, you will need:
- [Node.js](https://nodejs.org/en/) (v18 or higher)
- [PocketBase](https://pocketbase.io/docs/) executable for your platform

## Installation
WorkspaceHub is designed to be run directly on your host machine without the need for complex containerization like Docker.

See the [SETUP.md](./SETUP.md) file for comprehensive, step-by-step instructions on setting up WorkspaceHub on your local machine.

## Local Development
1. Start PocketBase: `./pocketbase serve --dir ./pb_data --migrationsDir ./pocketbase/pb_migrations`
2. Start the Jobs Server: `cd jobs && npm run dev`
3. Start the Next.js App: `npm run dev`

## Environment Variables
The application uses the following environment variables:

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_PB_URL` | URL of the PocketBase backend instance | `http://127.0.0.1:8090` |
| `NEXT_PUBLIC_APP_URL` | URL of the Next.js frontend application | `http://localhost:3000` |

## Folder Structure
- `/app`: Next.js frontend application and API routes.
- `/components`: Reusable React components and UI elements.
- `/jobs`: Background service for RSS, monitoring, and automated tasks.
- `/pocketbase`: Backend setup scripts, migrations, and Dockerfile (optional).
- `/public`: Static assets, logos, and favicons.

