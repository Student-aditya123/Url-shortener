# 🔗 URL Shortener

A simple and efficient **URL Shortener REST API** built using Node.js, Express.js, and MongoDB. It converts long URLs into short, unique URLs and redirects users to their original destinations.

The application also tracks the total number of visits (clicks) for each shortened URL and provides an analytics endpoint to retrieve visit history.

## 🚀 Features

- **Short URL Generation:** Generate unique short IDs for long URLs.
- **URL Redirection:** Redirect users to the original URL using the generated short ID.
- **Click Tracking:** Automatically record every visit with a timestamp.
- **URL Analytics:** Retrieve total clicks and complete visit history.
- **MongoDB Integration:** Store URL information and visit history using Mongoose.
- **RESTful API:** Simple API endpoints for URL management.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | NoSQL database |
| Mongoose | MongoDB object modeling |
| ShortID | Unique short ID generation |
| Nodemon | Automatic server restart during development |

## 📁 Project Structure

```text
URL-Shortener/
│
├── controllers/
│   └── defineurlrouter.js
│
├── models/
│   └── url.js
│
├── routes/
│   └── urlrouter.js
│
├── connection.js
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Student-aditya123/Url-shortener.git
```

### 2. Navigate to the Project Directory

```bash
cd Url-shortener
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure MongoDB

Create a MongoDB Atlas cluster and configure your MongoDB connection URI in `index.js`.

**Important:** Keep database credentials in environment variables instead of hardcoding them in your source code.

### 5. Start the Server

```bash
npm start
```

The server will start on:

```text
http://localhost:8000
```

## 📌 API Endpoints

The application provides the following REST API endpoints.

### 1. Generate a Short URL

**Endpoint:**

```http
POST /url
```

**Description:** Accepts a long URL and generates a unique shortened ID.

**Request Body:**

```json
{
  "url": "https://www.example.com/this-is-a-long-url"
}
```

**Response:**

```json
{
  "id": "abc123"
}
```

Your shortened URL can be accessed using:

```text
http://localhost:8000/url/abc123
```

### 2. Redirect to Original URL

**Endpoint:**

```http
GET /url/:shortId
```

**Description:** Finds the original URL using the short ID, records the visit timestamp, and redirects the user to the original destination.

**Example:**

```http
GET /url/abc123
```

**Expected Behavior:**

- Finds the corresponding short URL in MongoDB.
- Updates the visit history.
- Redirects the user to the original URL.

### 3. Get URL Analytics

**Endpoint:**

```http
GET /url/analytics/:shortId
```

**Description:** Returns the total number of clicks and the visit history for a particular shortened URL.

**Example:**

```http
GET /url/analytics/abc123
```

**Response:**

```json
{
  "totalClicks": 3,
  "analytics": [
    {
      "timestamp": 1798371000000
    },
    {
      "timestamp": 1798372000000
    },
    {
      "timestamp": 1798373000000
    }
  ]
}
```

## 🗄️ Database Schema

The application uses a MongoDB collection to store shortened URLs and their visit history.

**URL Model:**

| Field | Type | Description |
|---|---|---|
| shortId | String | Unique identifier for the shortened URL |
| redirectURL | String | Original destination URL |
| visitHistory | Array | Stores visit timestamps |
| createdAt | Date | Document creation timestamp |
| updatedAt | Date | Last document update timestamp |

**Example Document:**

```json
{
  "shortId": "abc123",
  "redirectURL": "https://www.example.com",
  "visitHistory": [
    {
      "timestamp": 1798371000000
    }
  ],
  "createdAt": "2026-12-27T10:00:00.000Z",
  "updatedAt": "2026-12-27T10:00:00.000Z"
}
```

## 🔄 Application Workflow

1. The client sends a long URL through a POST request.
2. Express.js receives the request and forwards it to the controller.
3. A unique short ID is generated.
4. The original URL and short ID are stored in MongoDB.
5. The API returns the generated short ID.
6. When a user accesses the shortened URL, the application finds the original URL.
7. The visit timestamp is recorded in MongoDB.
8. The user is redirected to the original URL.
9. The analytics endpoint returns the total clicks and visit history.

## 🎯 Future Improvements

- Add proper URL validation.
- Implement error handling for invalid or non-existent short IDs.
- Add environment variables for secure configuration.
- Create a frontend dashboard for URL management.
- Add user authentication and personalized URL management.
- Implement custom short URL aliases.
- Add expiration dates for shortened URLs.

## 👨‍💻 Author

**Aditya Singh**

- GitHub: [Student-aditya123](https://github.com/Student-aditya123)
- Project Repository: [URL Shortener](https://github.com/Student-aditya123/Url-shortener)

---

⭐ If you find this project useful, consider giving it a star!
