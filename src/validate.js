
function validateSong(body, partial = false) {
  const errors = [];
  const data = {};

  for (const field of ["title", "artist", "genre"]) {
    if (Object.hasOwn(body, field)) {
      if (
        typeof body[field] !== "string" ||
        body[field].trim() === ""
      ) {
        errors.push(`${field} must be a non-empty string`);
      } else {
        data[field] = body[field].trim();
      }
    } else if (!partial && field !== "genre") {
      errors.push(`${field} is required`);
    }
  }

  if (Object.hasOwn(body, "durationSec")) {
    if (
      !Number.isInteger(body.durationSec) ||
      body.durationSec <= 0
    ) {
      errors.push("durationSec must be a positive integer");
    } else {
      data.durationSec = body.durationSec;
    }
  }

  return { errors, data };
}

module.exports = { validateSong };
