# Coy Discover

A mobile-first anonymous crush discovery and
mutual matching application built as part of
the Coy SDE Intern assignment.

## Features

- Tinder-style swipe discovery
- Like and Pass functionality
- Mutual matching system
- Match notification popup
- Matches dashboard
- Persistent swipe history
- Responsive mobile-first UI

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Node.js
- MongoDB
- Mongoose

## Backend APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/feed | Fetch profiles |
| POST | /api/swipe | Like or Pass |
| GET | /api/matches | Fetch mutual matches |

## Local Setup

1. Clone the repository.
2. Install dependencies:

   npm install

3. Create `.env.local`:

   MONGODB_URI=mongodb://shubham:shubham@shubhcluster-shard-00-00.qcpc6.mongodb.net:27017,shubhcluster-shard-00-01.qcpc6.mongodb.net:27017,shubhcluster-shard-00-02.qcpc6.mongodb.net:27017/coy?ssl=true&replicaSet=atlas-4wo45v-shard-0&authSource=admin

4. Seed mock profiles:

   npm run db:seed

5. Start development server:

   npm run dev

## Environment Variables

MONGODB_URI

## Author

Shubham Mandal
