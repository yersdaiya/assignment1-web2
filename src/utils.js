
function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    ...headers
  });

  res.end(status === 204 ? undefined : JSON.stringify(data));
}

function sendError(res, status, message, details) {
  const error = { status, message };

  if (details) {
    error.details = details;
  }

  sendJson(res, status, { error });
}

async function parseBody(req) {
  let body = "";

  for await (const chunk of req) {
    body += chunk;
  }

  try {
    const data = JSON.parse(body);

    if (
      data === null ||
      typeof data !== "object" ||
      Array.isArray(data)
    ) {
      throw new Error();
    }

    return data;
  } catch {
    const error = new Error("Invalid JSON body");
    error.status = 400;
    throw error;
  }
}

module.exports = {
  sendJson,
  sendError,
  parseBody
};
