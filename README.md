# WattaFit — Your Closet. Endless Fits.

WattaFit is an AI-powered personal wardrobe assistant that helps users discover outfit combinations using clothes they already own.

## 1. Project Overview
Users upload pictures of their clothing items, organize their digital wardrobe, and generate personalized, occasion-ready outfits. WattaFit prioritizes recommending clothes users already own and never suggests random external products.

## 2. Main Features
- **Authentication**: JWT + HTTP-only cookie authentication with bcrypt password hashing, registration, login, logout, and password reset flow.
- **Digital Wardrobe**: Upload clothing images (JPG, PNG, WEBP), preview, search, filter by category/style, edit, and delete items.
- **AI Clothing Recognition**: Vision-capable AI service abstraction (`clothingRecognitionService.js`) that extracts clothing metadata when `AI_API_KEY` is configured, with seamless manual entry fallback.
- **AI Outfit Generator**: Rule-based scoring engine (color harmony, pattern balance, style consistency, occasion, weather, and user preferences) + optional LLM styling explanations.
- **Saved Outfits & Outfit Calendar**: Save favorite combinations and schedule them on specific dates.
- **Style Preferences & Settings**: Customize preferred aesthetics, favorite/avoided colors, fit, and manage account data.

## 3. Technology Stack
- **Frontend**: React.js, Vite, JavaScript, Tailwind CSS, Lucide React, React Router, Axios
- **Backend**: Node.js, Express.js, JavaScript (MVC Architecture), Helmet, CORS, Express Rate Limit, Zod
- **Database**: PostgreSQL (NeonDB) with Prisma ORM

## 4. Project Architecture
```
wattafit/
├── client/                 # React + Vite + Tailwind frontend
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── context/        # AuthContext, ToastContext
│       ├── layouts/        # DashboardLayout
│       ├── pages/          # Landing, Auth, Dashboard, Wardrobe, Generator, etc.
│       ├── services/       # Axios API client
│       └── utils/          # Constants & helpers
├── server/                 # Express MVC backend
│   ├── prisma/             # schema.prisma
│   ├── src/
│   │   ├── config/         # db.js, env.js
│   │   ├── controllers/    # Request/response handlers
│   │   ├── middleware/     # auth, error, validate, upload
│   │   ├── routes/         # REST API routes
│   │   ├── services/       # Outfit engine, AI recognition, image storage, email
│   │   ├── utils/          # AppError, asyncHandler
│   │   ├── validators/     # Zod schemas
│   │   ├── app.js
│   │   └── server.js
│   └── tests/              # Jest & Supertest suites
└── .env.example
```

## 5. Database Structure
Managed via Prisma (`server/prisma/schema.prisma`):
- `User`
- `ClothingItem`
- `Outfit`
- `OutfitItem` (many-to-many join table)
- `UserPreference`
- `OutfitSchedule`

## 6. Installation Instructions
```bash
# Clone the repository
git clone <your-repo-url>
cd WattaFit

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

## 7. Environment Variable Configuration
Copy `.env.example` to `.env` in the root directory (or `server/.env`) and fill in your credentials:
```env
DATABASE_URL="YOUR_NEON_DATABASE_CONNECTION_STRING"
JWT_SECRET="YOUR_JWT_SECRET"
CLIENT_URL="http://localhost:5173"
PORT=5000
NODE_ENV="development"

IMAGE_STORAGE_PROVIDER="YOUR_IMAGE_STORAGE_PROVIDER"
IMAGE_STORAGE_CREDENTIALS="YOUR_IMAGE_STORAGE_CREDENTIALS"

AI_API_KEY="YOUR_AI_API_KEY"
AI_MODEL="YOUR_AI_MODEL"
```

## 8. Running the Backend
```bash
cd server
npm run dev
```
The API will run on `http://localhost:5000`.

## 9. Running the Frontend
```bash
cd client
npm run dev
```
The app will run on `http://localhost:5173`.

## 10. Database Migration Instructions
Once `DATABASE_URL` is configured in `.env`:
```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
```

## 11. API Endpoint Documentation
- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`
- **Clothing**: `GET /api/clothes`, `POST /api/clothes`, `GET /api/clothes/:id`, `PUT /api/clothes/:id`, `DELETE /api/clothes/:id`, `POST /api/clothes/recognize`
- **Outfits**: `GET /api/outfits`, `POST /api/outfits/generate`, `POST /api/outfits/save`, `GET /api/outfits/:id`, `DELETE /api/outfits/:id`
- **Preferences**: `GET /api/preferences`, `PUT /api/preferences`
- **Calendar**: `GET /api/calendar`, `POST /api/calendar`, `PUT /api/calendar/:id`, `DELETE /api/calendar/:id`
- **Profile**: `GET /api/users/profile`, `PUT /api/users/profile`, `DELETE /api/users/account`

## 12. AI Integration Setup
- Set `AI_API_KEY` and `AI_MODEL` (e.g., `gpt-4o-mini`) in `.env` to enable vision-based clothing recognition and LLM styling explanations.
- Without `AI_API_KEY`, WattaFit automatically falls back to manual clothing entry and its deterministic rule-based outfit recommendation engine.

## 13. Testing
```bash
cd server
npm test
```
