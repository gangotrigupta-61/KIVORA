# KIVORA 🏡

KIVORA is a server-rendered property listing platform built with Node.js and Express. Users can discover listings, create and manage properties, upload images, view locations on a Mapbox map, and leave reviews.

## ✨ Features

- User registration, login, logout, and session persistence
- Create, edit, and delete property listings
- Owner-only listing authorization
- Cloudinary image uploads
- Mapbox geocoding and interactive maps
- User reviews with star ratings
- Review author authorization
- Flash success and error messages
- Joi server-side validation
- Bootstrap-based responsive interface
- Total-price display toggle with tax information
- Automatic cleanup of reviews when a listing is deleted

## 🛠 Technology Stack

| Area | Technology |
|---|---|
| Runtime | Node.js |
| Server | Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | Passport, passport-local-mongoose |
| Sessions | express-session, connect-mongo |
| Templates | EJS, ejs-mate |
| Validation | Joi |
| Image Storage | Cloudinary, Multer |
| Maps | Mapbox SDK and Mapbox GL JS |
| UI | Bootstrap 5, Font Awesome |
| Environment Variables | dotenv |

## 📋 Prerequisites

- Node.js and npm
- A MongoDB Atlas database or MongoDB-compatible session store
- A Cloudinary account
- A Mapbox access token
- Internet access for external assets and services

The package metadata specifies Node.js `v24.18.0`.

## 🚀 Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
ATLASDB_URL=mongodb+srv://username:password@cluster/database
SECRET=your-long-random-session-secret
CLOUD_NAME=your-cloudinary-name
CLOUD_API_KEY=your-cloudinary-api-key
CLOUD_API_SECRET=your-cloudinary-api-secret
MAP_TOKEN=your-mapbox-access-token
```

Never commit the `.env` file or any real credentials.

## ▶️ Running the Application

```bash
node app.js
```

The server listens on:

```text
http://localhost:8080
```

Open:

```text
http://localhost:8080/listings
```

## 🗺 Application Routes

### Listings

| Method | Route | Description | Access |
|---|---|---|---|
| `GET` | `/listings` | Display all listings | Public |
| `GET` | `/listings/new` | Display listing form | Logged in |
| `POST` | `/listings` | Create a listing | Logged in |
| `GET` | `/listings/:id` | Display listing details | Public |
| `GET` | `/listings/:id/edit` | Display edit form | Listing owner |
| `PUT` | `/listings/:id` | Update listing | Listing owner |
| `DELETE` | `/listings/:id` | Delete listing | Listing owner |

### Reviews

| Method | Route | Description | Access |
|---|---|---|---|
| `POST` | `/listings/:id/reviews` | Add a review | Logged in |
| `DELETE` | `/listings/:id/reviews/:reviewId` | Delete a review | Review author |

### Users

| Method | Route | Description |
|---|---|---|
| `GET` | `/signup` | Display registration form |
| `POST` | `/signup` | Register and log in a user |
| `GET` | `/login` | Display login form |
| `POST` | `/login` | Authenticate a user |
| `GET` | `/logout` | Log out the current user |

## 🧱 Project Structure

```text
KIVORA/
├── app.js                  # Application setup and middleware
├── cloudConfig.js          # Cloudinary and Multer configuration
├── schema.js               # Joi validation schemas
├── middleware.js           # Authentication and authorization guards
├── controllers/
│   ├── listings.js         # Listing operations
│   ├── reviews.js          # Review operations
│   └── users.js            # Authentication operations
├── models/
│   ├── listing.js          # Listing schema
│   ├── review.js           # Review schema
│   └── user.js             # User schema
├── routes/
│   ├── listing.js          # Listing routes
│   ├── review.js           # Review routes
│   └── user.js             # Authentication routes
├── views/
│   ├── layouts/            # Shared EJS layout
│   ├── includes/           # Navbar, footer, and flash partials
│   ├── listings/           # Listing templates
│   └── users/              # Registration and login templates
├── public/
│   ├── CSS/                # Application styles
│   └── js/                 # Map and form scripts
├── init/
│   ├── index.js            # Database seed runner
│   └── data.js             # Sample listing data
└── utils/
    ├── ExpressError.js     # Custom HTTP error
    └── wrapAsync.js        # Async route wrapper
```

## 🗃 Data Models

### Listing

- `title`
- `description`
- `image.url`
- `image.filename`
- `price`
- `location`
- `country`
- `geometry.type`
- `geometry.coordinates`
- `owner`
- `reviews`

### Review

- `comment`
- `rating` from `1` to `5`
- `createdAt`
- `author`

### User

- `username`
- `email`
- Password and authentication fields managed by `passport-local-mongoose`

## 🌱 Sample Data

The seed script is available at:

```bash
node init/index.js
```

It connects to `mongodb://127.0.0.1:27017/kivora`, deletes existing listings, and inserts sample listings.

> **Warning:** The script removes all documents from the local `Listing` collection before inserting sample records.

## ⚙️ Available npm Scripts

No application `start` script is currently configured.

```json
"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

Automated tests are not currently implemented.

## 🤝 Contributing

Contributions are welcome and appreciated.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git switch -c feature/your-feature-name
   ```

3. Make your changes and test them locally.
4. Commit your work with a clear message.
5. Open a pull request describing the problem, solution, and testing performed.

Please keep contributions focused, preserve the existing MVC structure, and avoid committing credentials or environment files.

## ⚠️ Current Implementation Notes

- Session data is stored in MongoDB.
- Listing owners and review authors cannot edit or delete content owned by another user.
- Listing locations are geocoded into GeoJSON coordinates with Mapbox.
- Listing image uploads require a working Cloudinary configuration.
- Listing updates can upload a replacement image.
- The seed script uses a fixed owner Object ID and a separate local MongoDB URL.
- The navbar search control is currently presentation-only.
- Privacy and Terms footer links do not have matching routes.
- No automated test suite is currently configured.
- Authentication UI text is inherited from the original Wanderlust-style branding.

## 💙 Thank You

Thank you for exploring KIVORA and supporting this project. Your feedback, bug reports, ideas, and pull requests help make the project better.

**Open for contributions — everyone is welcome to build with KIVORA!**
