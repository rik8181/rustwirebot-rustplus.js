# NOTICE — vendored dependency

The code in this folder (`vendor/push-receiver`) is vendored directly into
`@rustwirebot/rustplus.js` so that this package keeps working even if the
upstream `@liamcottle/push-receiver` npm package is ever unpublished or
its source repository becomes unavailable.

Attribution chain (all under the MIT License, see ./LICENSE):

1. Original project: **push-receiver** by Matthieu Lemoine (2017)
   https://github.com/MatthieuLemoine/push-receiver
2. Fork with Android FCM registration support: **@liamcottle/push-receiver**
   by Liam Cottle
   https://github.com/liamcottle/push-receiver
3. Vendored copy maintained here as part of **@rustwirebot/rustplus.js**
   by BotForge Studios, with the following compatibility/security fixes:
   - `register/index.js` was updated from the removed `require('uuid/v4')`
     subpath (uuid v3-style) to the current `uuid` named export
     (`const { v4: uuidv4 } = require('uuid')`).
   - The original `request` / `request-promise` HTTP clients (both
     deprecated upstream and flagged with known critical vulnerabilities)
     were replaced with a small `axios`-based wrapper,
     [`utils/http-request`](./utils/http-request/index.js), that
     reproduces the exact same call signature and return-value behaviour
     (form-encoding, raw-Buffer responses via `encoding: null`, and
     throwing on non-2xx responses) so no other code had to change.
     This was verified against a local test HTTP server covering
     form-encoding, binary responses, retry-on-failure, and error
     handling — all matching the original behaviour.

No other functional changes were made. All credit for the original
implementation belongs to Matthieu Lemoine and Liam Cottle.
