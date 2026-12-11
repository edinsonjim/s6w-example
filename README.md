# S6W Example

S6W is a proof of concept image gallery built with [Laravel for Rust](https://laravel.com/rust) and
Inertia. Drop your images and watch them get processed in the background, live.

![S6W gallery](docs/screenshot.jpg)

## Features

- **Drag and drop uploads.** Drop several images at once (JPG, PNG, or WebP, up to 5 MB each) and
  follow them with a live progress bar. Files are validated by their contents, not their name.
- **Background thumbnails.** A queue job resizes every upload to a 400 pixel WebP thumbnail and
  moves the photo through `pending`, `processing`, and `ready`, recording an error message when
  processing fails.
- **Live gallery.** Status changes broadcast over WebSockets, so cards update and thumbnails fade
  in without a page reload.
- **Gallery tools.** Filter by status, preview the original in a modal, and delete photos together
  with their stored files.

## Getting started

Requirements: the Laravel CLI, Rust 1.99 or newer, Node.js 22 or newer, and Docker.

Install the Laravel CLI with:

```sh
curl -fsSL https://laravel.com/install.sh | sh
```

Then, from the project directory:

```sh
laravel key:generate
docker compose up -d
npm install
laravel migrate
laravel dev
```

1. `laravel key:generate` creates the `.env` file from `.env.example` with a secure `APP_KEY`.
2. `docker compose up -d` starts PostgreSQL.
3. `npm install` installs the frontend dependencies.
4. `laravel migrate` creates the database tables.
5. `laravel dev` starts the app server, the queue worker, Vite, and the Reverb WebSocket server
   together.

Then open <http://localhost:8000> and drop some images.

