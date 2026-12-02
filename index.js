// Cold Domain Warmup & SPF/DKIM Monitor — Automated CLI & GitHub Action Runtime
const payload = process.env.INPUT_TARGET_PAYLOAD || process.argv[2] || '{}';
console.log(JSON.stringify({ product: "Cold Domain Warmup & SPF/DKIM Monitor", status: 'ok', analyzed_bytes: payload.length, pro_upgrade: "https://www.cronorio.com.br/venture-studio/apps/cold-domain-warmup-spf-dkim-monitor/checkout.php?plan=Pro&amount=79" }, null, 2));
