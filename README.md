
# Assignment 1 - Songs REST API

## Student Information

- Name: Dariya Yersainova
- Group: SE-2531
- Variant: 7
- Resource: Songs

## Project Description

This project is a REST API for managing songs.
It uses Node.js and the built-in HTTP module.
Song data is stored in a JSON file.

## How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run `npm start`.
4. Open http://localhost:3000.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Get API information |
| GET | /api/songs | Get all songs |
| GET | /api/songs/:id | Get one song |
| GET | /api/songs?artist=SEVENTEEN | Filter songs |
| POST | /api/songs | Create a song |
| PUT | /api/songs/:id | Replace a song |
| PATCH | /api/songs/:id | Update a song |
| DELETE | /api/songs/:id | Delete a song |

## HTTP Status Codes

- 200 OK
- 201 Created
- 204 No Content
- 400 Bad Request
- 404 Not Found

## Technologies

- Node.js
- JavaScript
- JSON
- Postman
- Git

## Testing

The API was tested using Postman.
CRUD operations, artist filtering, validation,
and not-found responses were tested.

## Conclusion

This assignment helped me understand REST APIs,
HTTP methods, CRUD operations, data validation,
JSON storage, and API testing with Postman.

## cURL Examples

Get all songs:

```bash
curl http://localhost:3000/api/songs
```

Filter songs by artist:

```bash
curl "http://localhost:3000/api/songs?artist=Rihanna"
```

Test unsupported method:

```bash
curl -i -X OPTIONS http://localhost:3000/api/songs
```

## AI Usage Statement

ChatGPT was used to assist with code development,debugging
The API requests were tested manually using Postman.
