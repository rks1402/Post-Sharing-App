# 📸 Post Sharing App

A full-stack post sharing application where users can upload images with captions and view them in a feed. Built with **React** on the frontend and **Express.js + MongoDB** on the backend, with **ImageKit** for cloud-based image storage.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)

---

## ✨ Features

- **Create Posts** — Upload an image and add a caption
- **View Feed** — Browse all posts with their images and captions
- **Cloud Image Storage** — Images are uploaded to ImageKit CDN for fast delivery
- **Responsive UI** — React-based SPA with client-side routing

---

## 🛠 Tech Stack

### Frontend

| Technology       | Purpose                  |
| ---------------- | ------------------------ |
| React 19         | UI library               |
| Vite 7           | Build tool & dev server  |
| React Router DOM | Client-side routing      |
| Axios            | HTTP requests to the API |
| ESLint           | Code linting             |

### Backend

| Technology   | Purpose                         |
| ------------ | ------------------------------- |
| Express 5    | Web server framework            |
| MongoDB      | Database (via MongoDB Atlas)    |
| Mongoose 9   | MongoDB object modeling (ODM)   |
| Multer       | Handling multipart file uploads |
| ImageKit SDK | Cloud image storage & delivery  |
| CORS         | Cross-origin resource sharing   |
| dotenv       | Environment variable management |

---

## 📁 Project Structure

```
project-1/
├── backend/
│   ├── server.js                      # Entry point — starts the server & connects to DB
│   ├── .env                           # Environment variables (PORT, DB URI, ImageKit key)
│   ├── package.json
│   └── src/
│       ├── app.js                     # Express app — routes & middleware setup
│       ├── db/
│       │   └── db.js                  # MongoDB connection using Mongoose
│       ├── models/
│       │   └── post.model.js          # Post schema (image URL + caption)
│       └── services/
│           └── storage.service.js     # ImageKit upload service
│
├── frontend/
│   ├── index.html                     # HTML entry point
│   ├── vite.config.js                 # Vite configuration
│   ├── package.json
│   └── src/
│       ├── main.jsx                   # React app bootstrap
│       ├── App.jsx                    # Router setup (Feed & CreatePost routes)
│       ├── index.css                  # Global styles
│       └── pages/
│           ├── Feed.jsx               # Displays all posts from the API
│           └── CreatePost.jsx         # Form to upload image + caption
│
├── .gitignore
└── README.md
```

---

## 🔄 How It Works

```
┌─────────────┐     POST /create-post      ┌──────────────┐     Upload Image     ┌──────────┐
│   React UI  │  ────────────────────────►  │  Express API │  ─────────────────►  │ ImageKit │
│ (CreatePost)│  (FormData: image+caption)  │   (Multer)   │  (Base64 via SDK)    │   CDN    │
└─────────────┘                             └──────┬───────┘                      └────┬─────┘
                                                   │                                   │
                                                   │ Save post (imageURL + caption)     │ Returns
                                                   ▼                                   │ image URL
                                            ┌──────────────┐                           │
                                            │   MongoDB    │  ◄────────────────────────┘
                                            │  (Atlas)     │
                                            └──────┬───────┘
                                                   │
                                    GET /posts      │  Returns all posts
                                                   ▼
┌─────────────┐     JSON response          ┌──────────────┐
│   React UI  │  ◄──────────────────────── │  Express API │
│   (Feed)    │   (array of posts)         │              │
└─────────────┘                            └──────────────┘
```

1. **User creates a post** → Fills in a caption and selects an image on the `CreatePost` page
2. **Frontend sends FormData** → Axios sends a `POST` request with the image file and caption
3. **Backend receives the upload** → Multer parses the multipart form data in memory
4. **Image is uploaded to ImageKit** → The storage service converts the image buffer to Base64 and uploads it via ImageKit SDK
5. **Post is saved to MongoDB** → The returned image URL and caption are stored as a new document
6. **User views the feed** → The `Feed` page fetches all posts from the `GET /posts` endpoint and renders them

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**
- A **MongoDB Atlas** cluster (or local MongoDB instance)
- An **ImageKit** account with a private API key

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd project-1
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (see [Environment Variables](#-environment-variables) below).

```bash
node server.js
```

The server will start on the port specified in your `.env` file (default: `3000`).

### 3. Setup the Frontend

```bash
cd frontend
npm install
npm run dev
```

The React app will start on `http://localhost:5173` (Vite's default port).

### 4. Use the App

- Navigate to `http://localhost:5173/create-post` to create a new post
- Navigate to `http://localhost:5173/feed` to view all posts

---

## 🔐 Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_URL=your_imagekit_private_key
```

| Variable               | Description                                     |
| ---------------------- | ----------------------------------------------- |
| `PORT`                 | Port number for the Express server              |
| `MONGODB_URI`          | MongoDB Atlas connection string                 |
| `IMAGEKIT_PRIVATE_URL` | Your ImageKit private API key for image uploads |

---

## 📡 API Endpoints

### `GET /posts`

Fetches all posts from the database.

**Response:**

```json
{
  "message": "Posts fetched successfully",
  "posts": [
    {
      "_id": "...",
      "image": "https://ik.imagekit.io/...",
      "caption": "A beautiful sunset"
    }
  ]
}
```

### `POST /create-post`

Creates a new post with an image and caption.

**Request:** `multipart/form-data`

| Field     | Type   | Description          |
| --------- | ------ | -------------------- |
| `image`   | File   | The image to upload  |
| `caption` | String | Caption for the post |

**Response:**

```json
{
  "message": "Post created successfully",
  "post": {
    "_id": "...",
    "image": "https://ik.imagekit.io/...",
    "caption": "A beautiful sunset"
  }
}
```

---

## 📝 Database Schema

### Post Model

| Field     | Type   | Description                         |
| --------- | ------ | ----------------------------------- |
| `image`   | String | URL of the image hosted on ImageKit |
| `caption` | String | Caption/description for the post    |

---

## 📄 License

ISC
