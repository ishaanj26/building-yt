# Video Sharing App

A YouTube-style video sharing application with a React frontend and an Express API. Users can create accounts, browse and play videos, view channels, and upload videos to S3 using presigned URLs.

## Features

- Sign up and sign in with JWT-based authentication.
- Browse videos and open an individual video page.
- View a channel and its uploaded videos.
- Upload a video file directly to S3 using a presigned URL.
- Store video metadata and user profiles in PostgreSQL.
- Share the signed-in user session across the frontend with React Context.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, React Router, Axios, CSS |
| Backend | Node.js, Express 5, TypeScript, `tsx`, Nodemon |
| Database | PostgreSQL, Prisma 7, `pg`, Prisma PostgreSQL adapter |
| Validation and authentication | Zod, bcrypt, JSON Web Tokens |
| Video storage | AWS S3, AWS SDK for JavaScript, S3 presigned URLs |

## Prerequisites

- Node.js and npm.
- A PostgreSQL database.
- An AWS S3 bucket with permission to upload objects. Configure AWS credentials through environment variables or the AWS default credential provider chain.
- A public base URL for uploaded objects if videos should be playable from the frontend.

## Configuration

Create `backend/.env` with the following values:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=3000

AWS_REGION="your-aws-region"
AWS_BUCKET_NAME="your-s3-bucket"
AWS_ACCESS_KEY_ID="your-access-key-id"
AWS_SECRET_ACCESS_KEY="your-secret-access-key"

# Public base URL used when constructing the saved video URL.
R2_Url="https://your-public-bucket-or-cdn-domain"
```

`AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` can be omitted when the backend runs with an AWS role or another supported default credential source. Do not commit `.env` files or real credentials.

## Install and run

### 1. Set up the backend

From the repository root:

```powershell
cd backend
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run start
```

`npx prisma db push` applies the Prisma schema to the configured PostgreSQL database. The seed command creates demo users and video records. The `start` script runs the TypeScript API with Nodemon and restarts it when backend files change.

An alternative backend command is:

```powershell
npm run start2
```

This runs the API directly with `tsx` without Nodemon. Run only one backend command at a time. The API listens on port `3000` by default, or the port configured by `PORT`.

### 2. Set up the frontend

Open a second terminal from the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). The frontend currently sends API requests to `http://localhost:3000`.

## Useful commands

Run these commands from the relevant project directory.

### Frontend (`frontend`)

```powershell
npm run dev       # Start the Vite development server
npm run build     # Type-check and create a production build in dist/
npm run lint      # Run ESLint
npm run preview   # Preview the production build locally
```

### Backend (`backend`)

```powershell
npm run start              # Start the API with Nodemon
npm run start2             # Start the API directly with tsx
npx prisma generate        # Generate the Prisma client
npx prisma db push         # Apply the Prisma schema to PostgreSQL
npx prisma db seed         # Populate the database with demo data
npx tsx prisma/seed.ts     # Run the seed script directly
```

## API overview

The backend defaults to `http://localhost:3000`.

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| `POST` | `/api/signup` | Create an account | No |
| `POST` | `/api/signin` | Sign in and receive a token and user profile | No |
| `GET` | `/api/videos` | List videos | No |
| `GET` | `/api/videos/:id` | Get a video and its channel details | No |
| `POST` | `/api/videos` | Save metadata for an uploaded video | Bearer token |
| `GET` | `/api/channel/:userName` | Get a channel and its videos; the parameter is matched to `channelName` | No |
| `POST` | `/getPreSignedUrl` | Generate an S3 upload URL | Bearer token |

For authenticated endpoints, send the token in the request header:

```http
Authorization: Bearer <token>
```

The upload flow requests a presigned URL from the API, uploads the file directly to S3 with `PUT`, then sends the video title, thumbnail URL, and saved video URL to `POST /api/videos`.

## Project structure

```text
backend/
  middleware/       JWT authentication middleware
  prisma/           Prisma schema, migrations, and demo seed
  routes/           Authentication, channel, video, and upload routes
  db.ts             Prisma client and PostgreSQL adapter
  index.ts          Express app setup and route mounting
  prisma.config.ts  Prisma schema, datasource, and seed configuration

frontend/
  src/
    components/     Shared UI components
    context/        Shared user session context
    screens/        Landing, sign-in/up, upload, channel, and video pages
    App.tsx         Router and application providers
```

## Database model

The Prisma schema defines:

- `User`: username, password hash, profile fields, and channel information.
- `Uploads`: video title, video URL, thumbnail URL, creation date, and owning user.
- `Gender`: `Male`, `Female`, or `Others`.

Each upload belongs to a user. Passwords are hashed with bcrypt; the raw password is not stored.
