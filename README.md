# LinkSnap – URL Shortener

A full-stack URL shortening application built with **React, Node.js, Express.js, and MongoDB**. LinkSnap transforms long URLs into short, shareable links and provides click tracking and URL history.

## Features

- **URL Shortening:** Convert long URLs into unique short links.
- **URL Redirection:** Redirect users to the original destination.
- **Click Tracking:** Track the number of visits for each shortened URL.
- **Analytics:** View click statistics for shortened URLs.
- **URL History:** Display the 10 most recently created URLs.
- **Copy to Clipboard:** Easily copy shortened links.
- **Input Validation:** Validate URLs and handle invalid requests.
- **Error Handling:** Handle API and server errors gracefully.
- **Responsive UI:** Designed for desktop and mobile devices.

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- nanoid
- express-validator

## Project Structure

```text
url-shortener/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── frontend/
│   ├── src/
│   └── package.json
├── .env.example
├── .gitignore
├── index.js
└── package.json
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Prabhavtripathi2/CodeAlpha_url-shortener.git
cd CodeAlpha_url-shortener
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/url_shortener
BASE_URL=http://localhost:3000
```

### 4. Start the backend

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

Ensure MongoDB is running before starting the backend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/urls/shorten` | Create a short URL |
| GET | `/api/urls` | Get latest 10 URLs |
| GET | `/api/urls/:shortCode/stats` | Get URL analytics |
| GET | `/:shortCode` | Redirect to original URL |

### Example: Create a Short URL

**Request**

```http
POST /api/urls/shorten
Content-Type: application/json
```

```json
{
  "originalUrl": "https://www.google.com"
}
```

**Example response**

```json
{
  "success": true,
  "message": "Short URL created successfully",
  "data": {
    "originalUrl": "https://www.google.com",
    "shortCode": "abc1234",
    "shortUrl": "http://localhost:3000/abc1234",
    "clicks": 0
  }
}
```

## How It Works

1. The user submits a long URL through the React frontend.
2. The Express backend validates the URL.
3. A unique short code is generated.
4. The original URL and short code are stored in MongoDB.
5. Visiting the short URL redirects the user to the original URL.
6. The click counter is incremented.
7. Users can view analytics and recent URL history.

## Future Improvements

- User authentication and personal dashboards.
- Custom short URL aliases.
- URL expiration.
- QR code generation.
- Advanced analytics and click statistics.

## Author

**Prabhav Tripathi**

GitHub: [Prabhavtripathi2](https://github.com/Prabhavtripathi2)

---

Built as part of the CodeAlpha internship project.