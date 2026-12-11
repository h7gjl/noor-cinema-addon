const { addonBuilder } = require("stremio-addon-sdk");

const manifest = {
  id: "com.noor.cinema",
  version: "1.0.0",
  name: "Noor Cinema",
  description: "Noor Cinema demo catalogue",
  resources: ["catalog", "meta", "stream"],
  types: ["movie"],
  catalogs: [{ type: "movie", id: "noor-demo", name: "Noor Cinema Demo" }],
  idPrefixes: ["tt"]
};

const builder = new addonBuilder(manifest);
const demo = {
  id: "tt1254207",
  type: "movie",
  name: "Big Buck Bunny",
  description: "A public-domain animated short film used for testing playback.",
  releaseInfo: "2008",
  runtime: "00:10:34"
};

builder.defineCatalogHandler(({ type, id }) => {
  if (type === "movie" && id === "noor-demo") return Promise.resolve({ metas: [demo] });
  return Promise.resolve({ metas: [] });
});

builder.defineMetaHandler(({ type, id }) => {
  if (type === "movie" && id === demo.id) return Promise.resolve({ meta: demo });
  return Promise.resolve({ meta: null });
});

builder.defineStreamHandler(({ type, id }) => {
  if (type === "movie" && id === demo.id) {
    return Promise.resolve({
      streams: [{
        title: "Public demo video",
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      }]
    });
  }
  return Promise.resolve({ streams: [] });
});

module.exports = builder;
