# Library Management API

REST API for books and members, built with Node.js, Express, MongoDB and Mongoose.

## Setup
1. `npm install`
2. Create `.env` with `MONGODB_URI=your_connection_string`
3. `npm start` (runs on http://localhost:3000, needs Node 20.19+)

## Endpoints
| Method | Books | Members |
|---|---|---|
| POST / GET | `/books` | `/members` |
| GET / PUT / DELETE | `/books/:id` | `/members/:id` |

## Fields
- Book: title, author, isbn (unique), publishedYear, available
- Member: name, email (unique), phone

## Errors
- 400: invalid input, JSON or ID
- 404: record or route not found
- 409: duplicate ISBN or email
## Screenshots (Postman)

### Create (POST)
![POST](screenshots/POST.png)

### Read all (GET)
![GET all](screenshots/GET.png)

### Read one (GET by ID)
![GET by ID](screenshots/GET_by_ID.png)

### Update (PUT)
![PUT](screenshots/PUT.png)

### Delete (DELETE)
![DELETE](screenshots/DELETE.png)

### Update a deleted record
![Update deleted](screenshots/updateDeletedData.png)

### Duplicate POST
![Duplicate POST](screenshots/same_POST.png)
