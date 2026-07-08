// Minimal request-promise-compatible HTTP client built on axios.
//
// This replaces the original `request`/`request-promise` dependency (both
// deprecated and flagged with known vulnerabilities) while preserving the
// exact call signature and return-value semantics the vendored
// push-receiver code was written against:
//   - options: { url, method, headers, form, body, encoding }
//   - `form`  -> sent as application/x-www-form-urlencoded
//   - `body`  -> sent as-is (string or Buffer, e.g. protobuf bytes)
//   - default return value: response body as a UTF-8 string
//   - `encoding: null` -> return value is the raw response Buffer
//     (used for binary/protobuf responses, e.g. the GCM checkin call)
//   - non-2xx responses throw, same as request-promise's default behaviour
const axios = require('axios');
const querystring = require('querystring');

module.exports = async function httpRequest(options = {}) {
  const { url, method = 'GET', headers = {}, form, body, encoding } = options;

  let data = body;
  const finalHeaders = { ...headers };

  if (form) {
    data = querystring.stringify(form);
    if (!Object.keys(finalHeaders).some((h) => h.toLowerCase() === 'content-type')) {
      finalHeaders['Content-Type'] = 'application/x-www-form-urlencoded';
    }
  }

  const response = await axios.request({
    url,
    method,
    headers: finalHeaders,
    data,
    responseType: 'arraybuffer',
    // Prevent axios from trying to JSON-parse the body for us — callers
    // expect a raw string/Buffer, exactly like request-promise returned.
    transformResponse: [(d) => d],
  });

  const buffer = Buffer.from(response.data);
  return encoding === null ? buffer : buffer.toString('utf8');
};
