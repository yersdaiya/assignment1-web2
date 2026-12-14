
const {
  getSongs,
  getSong,
  createSong,
  updateSong,
  deleteSong
} = require("./handlers");

const { sendJson, sendError } = require("./utils");

async function router(req, res) {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;
  const method = req.method;

  if (pathname === "/" && method === "GET") {
    return sendJson(res, 200, {
      fullName: "Dariya Yersainova",
      group: "SE-2531",
      variant: 7,
      resource: "Songs",
      endpoints: [
        "GET /",
        "GET /api/songs",
        "GET /api/songs/:id",
        "POST /api/songs",
        "PUT /api/songs/:id",
        "PATCH /api/songs/:id",
        "DELETE /api/songs/:id"
      ]
    });
  }

  if (pathname === "/api/songs") {
    if (method === "GET") {
      return getSongs(req, res, url);
    }

    if (method === "POST") {
      return createSong(req, res);
    }

    res.setHeader("Allow", "GET, POST");
    return sendError(res, 405, "Method not allowed");
  }

  const match = pathname.match(/^\/api\/songs\/([^/]+)$/);

  if (match) {
    const id = match[1];

    if (method === "GET") {
      return getSong(req, res, id);
    }

    if (method === "PUT") {
      return updateSong(req, res, id, false);
    }

    if (method === "PATCH") {
      return updateSong(req, res, id, true);
    }

    if (method === "DELETE") {
      return deleteSong(req, res, id);
    }

    res.setHeader("Allow", "GET, PUT, PATCH, DELETE");
    return sendError(res, 405, "Method not allowed");
  }

  if (pathname === "/") {
    res.setHeader("Allow", "GET");
    return sendError(res, 405, "Method not allowed");
  }

  sendError(res, 404, "Route not found");
}

module.exports = router;
