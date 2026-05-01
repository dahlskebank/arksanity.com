// Fetches messages from a Discord channel at build time via Discord REST API v10.
// Requires DISCORD_BOT_TOKEN and DISCORD_CHANNEL_ID in .env

const DISCORD_API = "https://discord.com/api/v10";
const LIMIT = 100;

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function formatDateLabel(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Parse Discord markdown into HTML.
// Input is already HTML-escaped so: & → &amp;, < → &lt;, > → &gt;
function parseMarkdown(html) {
  // -- Protect code blocks from inline markdown --
  const codeBlocks = [];
  html = html.replace(/```(?:[a-z]*\n)?([\s\S]*?)```/gi, (_, code) => {
    codeBlocks.push(code.trim());
    return `\x01CB${codeBlocks.length - 1}\x01`;
  });
  const inlineCodes = [];
  html = html.replace(/`([^`\n]+)`/g, (_, code) => {
    inlineCodes.push(code);
    return `\x01IC${inlineCodes.length - 1}\x01`;
  });

  // -- Custom emoji: <:name:id> or <a:name:id> --
  html = html.replace(/&lt;a?:(\w+):(\d+)&gt;/g, (_, name, id) => {
    return `<img class="discord-emoji" src="https://cdn.discordapp.com/emojis/${id}.webp?size=32" alt=":${name}:" title=":${name}:">`;
  });

  // -- Block-level: blockquotes (line starts with &gt; after HTML escape) --
  html = html.split("\n").map((line) => {
    if (/^&gt; ?/.test(line)) {
      return `<div class="discord-blockquote">${line.replace(/^&gt; ?/, "")}</div>`;
    }
    return line;
  }).join("\n");

  // -- Inline: order matters (longest/greediest patterns first) --
  html = html.replace(/\*\*\*(.+?)\*\*\*/gs, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/gs, "<strong>$1</strong>");
  html = html.replace(/__(.+?)__/gs, "<u>$1</u>");
  html = html.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  html = html.replace(/~~(.+?)~~/gs, "<s>$1</s>");
  html = html.replace(/\|\|(.+?)\|\|/gs, `<span class="discord-spoiler" title="Spoiler (hover to reveal)">$1</span>`);

  // -- Restore protected blocks --
  inlineCodes.forEach((c, i) => {
    html = html.replace(`\x01IC${i}\x01`, `<code>${c}</code>`);
  });
  codeBlocks.forEach((c, i) => {
    html = html.replace(`\x01CB${i}\x01`, `<pre><code>${c}</code></pre>`);
  });

  return html;
}

// Process content: escape HTML, parse markdown, replace mentions, convert newlines
function processContent(content, mentions) {
  if (!content) return "";

  // 1. Escape HTML entities (prevents XSS)
  let out = content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // 2. Parse Discord markdown
  out = parseMarkdown(out);

  // 3. Styled @mention spans (mentions are now &lt;@id&gt; after escaping)
  for (const user of mentions || []) {
    const re = new RegExp(`&lt;@!?${user.id}&gt;`, "g");
    out = out.replace(re, `<span class="discord-mention">@${user.global_name || user.username}</span>`);
  }

  // 4. Newlines → <br>
  out = out.replace(/\n/g, "<br>");

  return out;
}

module.exports = async function () {
  const token = process.env.DISCORD_BOT_TOKEN;
  const channelId = process.env.DISCORD_CHANNEL_ID;

  if (!token || token === "PASTE_YOUR_NEW_TOKEN_HERE") {
    console.warn("[discordNews] No DISCORD_BOT_TOKEN set — skipping fetch.");
    return [];
  }

  let raw = [];

  try {
    const url = `${DISCORD_API}/channels/${channelId}/messages?limit=${LIMIT}`;
    const res = await fetch(url, {
      headers: {
        Authorization: `Bot ${token}`,
        "User-Agent": "ArksanityBot/1.0",
      },
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`[discordNews] Discord API error ${res.status}: ${body}`);
      return [];
    }

    raw = await res.json();
    console.log(`[discordNews] Fetched ${raw.length} messages.`);
  } catch (err) {
    console.error("[discordNews] Fetch failed:", err.message);
    return [];
  }

  // Discord returns newest-first; reverse to process chronologically for continuation detection
  const chronological = [...raw].reverse();

  const groups = [];
  let currentDate = null;
  let currentGroup = null;

  for (let i = 0; i < chronological.length; i++) {
    const msg = chronological[i];
    const prev = chronological[i - 1];

    // Only regular messages and replies
    if (msg.type !== 0 && msg.type !== 19) continue;

    const dateLabel = formatDateLabel(msg.timestamp);
    if (dateLabel !== currentDate) {
      currentDate = dateLabel;
      currentGroup = { dateLabel, messages: [] };
      groups.push(currentGroup);
    }

    // Continuation: same author, within 7 minutes, same date
    const isContinuation =
      prev &&
      (prev.type === 0 || prev.type === 19) &&
      prev.author.id === msg.author.id &&
      new Date(msg.timestamp) - new Date(prev.timestamp) < 7 * 60 * 1000 &&
      formatDateLabel(prev.timestamp) === dateLabel;

    // Image attachments
    const images = (msg.attachments || [])
      .filter((a) => a.content_type && a.content_type.startsWith("image/"))
      .map((a) => a.url);

    // All embed types
    const embeds = (msg.embeds || []).map((e) => ({
      color: e.color ? `#${e.color.toString(16).padStart(6, "0")}` : "#1a4a6b",
      provider: e.provider?.name || null,
      title: e.title || null,
      url: e.url || null,
      description: e.description || null,
      thumbnail: e.thumbnail?.url || e.image?.url || null,
    }));

    // Reactions
    const reactions = (msg.reactions || []).map((r) => ({
      emoji: r.emoji.name,
      count: r.count,
    }));

    currentGroup.messages.push({
      id: msg.id,
      isContinuation,
      time: formatTime(msg.timestamp),
      content: processContent(msg.content, msg.mentions),
      images,
      embeds,
      reactions,
    });
  }

  // Reverse: newest date group first, newest messages within each group first
  groups.reverse();
  groups.forEach((g) => g.messages.reverse());

  return groups;
};
