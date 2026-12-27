// Build-time values: available in every template as {{ build.xxx }}.
//
//   build.cacheBust   1798272699440   (when this build ran, as a number)
//
// The templates put it after our own CSS and JS as ?v=…, so every build gives
// them a new address. Without it, a browser may keep an old file for a month
// (.htaccess), and so may the host: see "The pages go last" in docs/deploy.md.
//
// A FUNCTION and not a plain value: Eleventy calls it for every build, also
// while it watches. A plain value would stay the same until you restart it.

module.exports = () => ({ cacheBust: Date.now() });
