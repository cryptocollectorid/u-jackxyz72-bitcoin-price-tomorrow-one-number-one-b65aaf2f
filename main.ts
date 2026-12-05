// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun entry — deterministic, no network at runtime.
// Call grounded on the live price checked at build time:
// BTC ~$42,107 (CoinGecko) / $42,116 (Coinbase spot), 24h -18%,
// intraday low ~$40,703, at 2026-12-05 16:14 UTC (23:14 WIB).
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "$41,800. Bitcoin holds above Friday's intraday low as forced selling exhausts and dip buyers defend the round-number shelf into the daily close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
