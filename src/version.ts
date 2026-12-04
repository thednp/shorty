import pkg from "../package.json" with { type: "JSON" };

/** The library version, taken from `package.json`. */
export const version = pkg.version;
