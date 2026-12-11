const { serveHTTP } = require("stremio-addon-sdk");
const builder = require("./addon");

const port = Number(process.env.PORT || 7000);
serveHTTP(builder.getInterface(), { port });
console.log(`Noor Cinema addon listening on port ${port}`);
