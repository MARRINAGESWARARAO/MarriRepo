
# NoteApp Full Project Documentation

This is a full-stack note-taking application with a React frontend and a Node.js/Express backend.

## Table of Contents
- [Project Structure](#project-structure)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Reference](#api-reference)
- [Usage](#usage)
- [Additional Notes](#additional-notes)

---

## Project Structure

- `BackendNote/` - Node.js/Express backend (API, authentication, notes management)
- `frontendNote/my-notes-app/` - React frontend (user interface)

---

## Backend Setup (`BackendNote`)

1. **Install dependencies:**
   ```sh
   cd BackendNote
   npm install
   ```
2. **Configure environment variables:**
   - Create a `.env` file in `BackendNote/` if required (see `BackendNote/Readme` for details).
3. **Build (if using TypeScript):**
   ```sh
   npm run build
   ```
4. **Start the backend server:**
   ```sh
   npm start
   ```
   Or, for development with auto-reload:
   ```sh
   npm run dev
   ```

---

## Frontend Setup (`frontendNote/my-notes-app`)

1. **Install dependencies:**
   ```sh
   cd frontendNote/my-notes-app
   npm install
   ```
2. **Start the frontend development server:**
   ```sh
   npm start
   ```
   The app will be available at `http://localhost:3000` by default.
3. **Build for production:**
   ```sh
   npm run build
   ```
   The production-ready files will be in the `build/` directory.

---

## API Reference

### Auth APIs

#### Sign Up
`POST http://localhost:5000/api/auth/signup`
```
{
  "email": "user@example.com",
  "name": "User Name",
  "password": "yourpassword"
}
```
**Response:**
```
{
  "token": "JWT_TOKEN",
  "user": { "id": 1, "email": "user@example.com", "name": "User Name" }
}
```

#### Login
`POST http://localhost:5000/api/auth/login`
```
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```
**Response:**
```
{
  "token": "JWT_TOKEN",
  "user": { "id": 1, "email": "user@example.com", "name": "User Name" }
}
```

---

### Note APIs (require Authorization: Bearer <token> header)

#### Get Notes
`GET http://localhost:5000/api/notes`

#### Create Note
`POST http://localhost:5000/api/notes`
```
{
  "title": "Note Title",
  "content": "Note content"
}
```
**Response:**
```
{ "message": "Note created" }
```

#### Delete Note
`DELETE http://localhost:5000/api/notes/:id`
**Response:**
```
{ "message": "Note deleted" }
```

---

## Usage

1. Start the backend server (see Backend Setup).
2. Start the frontend server (see Frontend Setup).
3. Open your browser at `http://localhost:3000` and sign up or log in.
4. Create, view, and delete notes as desired.

---

## Additional Notes
- Make sure the backend server is running before using the frontend for full functionality.
- Adjust API endpoints in the frontend if your backend runs on a different port or host.
- For more details, see the `BackendNote/Readme` or comments in the code.
