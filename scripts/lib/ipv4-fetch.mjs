// Preloaded via NODE_OPTIONS=--import by scripts/deploy.mjs.
//
// On this workstation Node's fetch to api.cloudflare.com intermittently dies with
// ECONNRESET through the IPv6 path (plain fetch: ~1 in 3 failures; forced IPv4: 0/6).
// Wrangler's own undici calls inherit this global dispatcher, so pinning the agent to
// family:4 here fixes the flaky `wrangler deploy` / `pages deploy` failures.
import { setGlobalDispatcher, Agent } from 'undici';

setGlobalDispatcher(new Agent({ connect: { family: 4 } }));
