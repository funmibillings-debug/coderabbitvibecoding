# CSM Daily Command Center

A demo portfolio app for Customer Success Managers at developer-tools companies. Manage your day, triage accounts, and track tasks — all with realistic mock data (no real API integrations).

## Tech Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- React Router v6
- @dnd-kit for kanban drag-and-drop
- localStorage for persistence

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Demo Walkthrough

Use this script to walk through the app in a portfolio presentation:

1. **Start on Dashboard** — Review today's 5 calendar meetings, 5 priority emails, 2 outreach accounts (Acme Corp, DataPulse), and 2 Gong at-risk calls (Acme, Nimbus).

2. **Triage inbox** — Click an email (e.g. Sarah Chen at Acme). Review the AI-drafted reply, edit if desired, and click **Send reply**. Refresh the page — the email stays sent.

3. **Review Gong alert** — Expand the Acme "Build vs Buy" call. Read risk signals and the suggested action plan. Click **Create task on board** — you'll land on the Project Board with a pre-filled task dialog.

4. **Check an at-risk account** — From Outreach Queue, click **Acme Corp**. Review use case, contacts, risks, whitespace opportunities, and champion notes. Add account notes (persisted to localStorage).

5. **Manage tasks** — Go to Project Board. Drag tasks between To Do / In Progress / Done columns. Add a new task or complete the Gong pre-filled one. Filter by account or milestone tag.

6. **Reset demo** — Click **Reset demo data** in the nav to restore fresh mock data.

## Features

### Home Dashboard
- Today's calendar meetings (mock Google Calendar)
- Priority inbox with editable AI-drafted replies (mock Gmail)
- Outreach queue (health < 60 AND engagement < 50)
- Gong at-risk calls with expandable action plans

### Account Plans
- One page per account with use case, contacts, risks, whitespace, champion, and email history
- Editable account notes persisted to localStorage

### Project Board
- Kanban board: To Do / In Progress / Done
- Tasks tied to accounts with owner, deadline, and milestone tags
- Drag-and-drop with overdue highlighting
- Filters by account and milestone

## Build

```bash
npm run build
npm run preview
```
