// Real food photography — every URL below was checked with curl -I and
// returns HTTP 200, and the image content was looked at to make sure the
// photo matches its caption. Unsplash, images.unsplash.com.
// Do not swap these for untested IDs — a broken photo is worse than none.
const U = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PHOTOS = {
  // Home cover: curry and rice in steel bowls
  hero: U("photo-1585937421612-70a008356fbe", 1400),
  // Food of the day: roasted chickpeas in a bowl
  chana: U("photo-1515543904379-3d757afe72e4", 800),
  // Pantry page: a pile of packaged snack packets
  pantryPackets: U("photo-1566478989037-eec170784d0b", 1400),
  // Tiffin days, matched to the dish in the caption
  tiffin: {
    Monday: U("photo-1668236543090-82eba5ee5976", 800), // masala dosa
    Tuesday: U("photo-1589302168068-964664d93dc0", 800), // rice / biryani plate
    Wednesday: U("photo-1565557623262-b51c2513a641", 800), // naan + curry
    Thursday: U("photo-1596797038530-2c107229654b", 800), // savoury curry pan
    Friday: U("photo-1630383249896-424e482df921", 800), // idli, vada + sambar
    Saturday: U("photo-1512058564366-18510be2db19", 800), // rice pan with lemon
    Sunday: U("photo-1589301760014-d929f3979dbc", 800), // idli on a banana leaf
  },
  // Learn cards, in the same order as the 9 cards from /api/learn
  learn: [
    U("photo-1546833999-b9f581a1996d", 900), // protein — a protein plate
    U("photo-1498837167922-ddd27525d352", 900), // iron — fresh vegetables
    U("photo-1550583724-b2692b85b150", 900), // calcium — milk
    U("photo-1490474418585-ba9bad8fd0ea", 900), // vitamins — fruit
    U("photo-1567620905732-2d1ec7ab7445", 900), // sugar trap — pancakes, syrup
    U("photo-1596040033229-a9821ebd058d", 900), // salt — spices
    U("photo-1606755962773-d324e0a13086", 900), // ads vs labels — a burger
    U("photo-1626777552726-4a6b54c97e46", 900), // balanced plate — a thali
    U("photo-1493770348161-369560ae357d", 900), // read a label — breakfast spread
  ],
};
