// Fetches mod details from Steam API at build time.
// Pulls all items from the Arksanity workshop collection, then fetches
// title + preview image for each mod.

const COLLECTION_ID = "2969428845";

module.exports = async function () {
  try {
    // Step 1: Get all mod IDs from the collection
    const collectionParams = new URLSearchParams({
      collectioncount: "1",
      "publishedfileids[0]": COLLECTION_ID,
    });

    const collectionRes = await fetch(
      "https://api.steampowered.com/ISteamRemoteStorage/GetCollectionDetails/v1/",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: collectionParams.toString(),
      }
    );

    const collectionData = await collectionRes.json();
    const children =
      collectionData?.response?.collectiondetails?.[0]?.children ?? [];

    if (!children.length) {
      console.warn("[mods.js] No items found in Steam collection.");
      return [];
    }

    const ids = children.map((c) => c.publishedfileid);

    // Step 2: Fetch details for every mod in one request
    const detailParams = new URLSearchParams();
    detailParams.append("itemcount", ids.length);
    ids.forEach((id, i) => detailParams.append(`publishedfileids[${i}]`, id));

    const detailsRes = await fetch(
      "https://api.steampowered.com/ISteamRemoteStorage/GetPublishedFileDetails/v1/",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: detailParams.toString(),
      }
    );

    const detailsData = await detailsRes.json();
    const items = detailsData?.response?.publishedfiledetails ?? [];

    return items
      .filter((mod) => mod.result === 1) // exclude deleted/private items
      .sort((a, b) => a.title.localeCompare(b.title));

  } catch (err) {
    console.error("[mods.js] Steam API fetch failed:", err.message);
    return [];
  }
};
