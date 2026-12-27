/*
 * ============================================================
 *  CHECK THE FEEDS  —  scripts/check-feeds.js   (npm run check:feeds)
 * ============================================================
 *
 *  News comes from Discord and Mods from Steam, both fetched while the
 *  site is built. If one of them is down (or the bot token is missing),
 *  the build still succeeds, so you can work on the site offline. The
 *  page is then empty, though, and must not replace the good one online.
 *
 *  This looks at the BUILT pages and exits 1 when:
 *   - News has no messages, or Mods has no mods;
 *   - News shows an image straight from Discord's server. Those links
 *     stop working after about 24 hours (see src/_data/discordNews.js);
 *   - News shows a downloaded image that isn't in _site/.
 *
 *  `npm run deploy` and `npm run deploy:batch` both run it first.
 * ============================================================
 */

const fs = require("fs");
const path = require("path");

const SITE = path.join(__dirname, "..", "_site");
const problems = [];

// Returns the built page as text, or "" (and a problem) when it doesn't exist.
function read(page) {
  const file = path.join(SITE, page);
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf8");
  problems.push(`_site/${page} is missing. Run \`npm run build\` first.`);
  return "";
}

const news = read("news/index.html");
const mods = read("mods/index.html");

const messages = (news.match(/class="discord-msg[ "]/g) || []).length;
const modCards = (mods.match(/steamcommunity\.com\/sharedfiles\/filedetails\/\?id=\d+"\s+target="_blank"[^>]*class="ark-card/g) || []).length;

if (news && !messages) problems.push("News has no messages. See the [discordNews] line in the build output.");
if (mods && !modCards) problems.push("Mods has no mods. See the [mods.js] line in the build output.");

// Every image address on the News page.
const images = [...news.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
const expiring = images.filter((src) => /discordapp\.(com|net)\/(ephemeral-)?attachments\//.test(src));
if (expiring.length) problems.push(`News links to ${expiring.length} image(s) on Discord that expire within a day.`);

const saved = images.filter((src) => src.startsWith("/assets/news/"));
for (const src of saved) {
  if (!fs.existsSync(path.join(SITE, src))) problems.push(`News shows ${src}, but the file is not in _site/.`);
}

if (problems.length) {
  for (const p of problems) console.error("check-feeds: " + p);
  console.error("check-feeds: not safe to deploy.");
  process.exit(1);
}
console.log(`check-feeds: ${messages} messages, ${saved.length} news images, ${modCards} mods. OK.`);
