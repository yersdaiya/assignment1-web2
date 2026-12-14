
const { randomUUID } = require("crypto");
const { readAll, writeAll } = require("./storage");
const { validateSong } = require("./validate");
const { sendJson, sendError, parseBody } = require("./utils");

// Get all songs and filter by artist
async function getSongs(req, res, url) {
  let songs = await readAll();
  const artist = url.searchParams.get("artist");

  if (artist !== null) {
    songs = songs.filter(song =>
      song.artist.toLowerCase() === artist.toLowerCase()
    );
  }

  sendJson(res, 200, {
    count: songs.length,
    data: songs
  });
}

// Get one song
async function getSong(req, res, id) {
  const songs = await readAll();
  const song = songs.find(song => song.id === id);

  if (!song) {
    return sendError(res, 404, "Song not found");
  }

  sendJson(res, 200, { data: song });
}

// Create a song
async function createSong(req, res) {
  const body = await parseBody(req);
  const { errors, data } = validateSong(body);

  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const songs = await readAll();
  const now = new Date().toISOString();

  const song = {
    id: randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now
  };

  songs.push(song);
  await writeAll(songs);

  sendJson(res, 201, { data: song }, {
    Location: `/api/songs/${song.id}`
  });
}

// Replace or update a song
async function updateSong(req, res, id, partial = false) {
  const songs = await readAll();
  const index = songs.findIndex(song => song.id === id);

  if (index === -1) {
    return sendError(res, 404, "Song not found");
  }

  const body = await parseBody(req);
  const { errors, data } = validateSong(body, partial);

  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const oldSong = songs[index];

  const updatedSong = {
    ...(partial ? oldSong : {}),
    ...data,
    id: oldSong.id,
    createdAt: oldSong.createdAt,
    updatedAt: new Date().toISOString()
  };

  songs[index] = updatedSong;
  await writeAll(songs);

  sendJson(res, 200, { data: updatedSong });
}

// Delete a song
async function deleteSong(req, res, id) {
  const songs = await readAll();
  const index = songs.findIndex(song => song.id === id);

  if (index === -1) {
    return sendError(res, 404, "Song not found");
  }

  songs.splice(index, 1);
  await writeAll(songs);

  sendJson(res, 204);
}

module.exports = {
  getSongs,
  getSong,
  createSong,
  updateSong,
  deleteSong
};
