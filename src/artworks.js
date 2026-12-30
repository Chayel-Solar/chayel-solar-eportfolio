const imageFiles = import.meta.glob(
  "./assets/art/**/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP,gif,GIF,avif,AVIF,svg,SVG}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);


// CUSTOM ARTWORK TITLES AND CATEGORIES

const artworkDetails = {
  "beachhouse-sketch": {
    title: "Beach House",
    category: "Architecture",
  },

  bedroom: {
    title: "Bedroom at Twilight",
    category: "Digital Illustration",
  },

  "beta-sculpture": {
    title: "Betta Fish",
    category: "Mixed Media",
    description: "An illuminated wire sculpture.",
  },

  cats: {
    title: "Feline Anatomy Study",
    category: "Digital Illustration",
    dark: true,
  },

  catuccino: {
    title: "Catuccino",
    category: "Digital Illustration",
  },

  "flower-sketch": {
    title: "Botanical Study",
    category: "Sketchbook",
  },

  "foot-sketch": {
    title: "Foot Anatomy Study",
    category: "Anatomical Studies",
  },

  "hand-practice": {
    title: "Hand Studies",
    category: "Anatomical Studies",
  },

  "horse-skull": {
    title: "Equine Anatomy",
    category: "Anatomical Studies",
  },

  "house-sketch": {
    title: "Residential Architecture",
    category: "Architecture",
  },

  "howard-hall": {
    title: "Howard Hall",
    category: "Architecture",
    description: "A fifteen-minute observational sketch.",
  },

  mountains: {
    title: "Mountain Retreat",
    category: "Digital Illustration",
  },

  "movement-sketches": {
    title: "Studies in Movement",
    category: "Anatomical Studies",
  },

  shells: {
    title: "Shell Morphology",
    category: "Anatomical Studies",
  },

  "snowy-city": {
    title: "City Under the Northern Lights",
    category: "Digital Illustration",
  },
};


// AUTOMATIC FOLDER CATEGORIES

const folderCategories = {
  digital: "Digital Illustration",
  sketchbook: "Sketchbook",
  "mixed-media": "Mixed Media",
};


// AUTOMATIC TITLE FORMATTING

function formatTitle(name) {
  return name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}


// FEATURED ARTWORK ORDER

const featuredOrder = [
  "mountains",
  "snowy-city",
  "bedroom",
  "cats",
  "beta-sculpture",
];


// AUTOMATIC ARTWORK IMPORTS

export const artworks = Object.entries(imageFiles)
  .map(([path, src]) => {

    const relativePath = path.replace("./assets/art/", "");

    const folders = relativePath.split("/");

    const filename = folders[folders.length - 1];

    const name = filename
      .replace(/\.[^.]+$/, "")
      .toLowerCase();

    const details = artworkDetails[name] || {};

    const folder = folders.length > 1
      ? folders[0]
      : "";

    const category =
      details.category ||
      folderCategories[folder] ||
      (folder ? formatTitle(folder) : "Other Artwork");

    return {
      id: relativePath,
      name,
      filename,
      src,
      title: details.title || formatTitle(name),
      category,
      description: details.description || "",
      dark: details.dark || false,
    };

  })
  .sort((a, b) => {

    const indexA = featuredOrder.indexOf(a.name);
    const indexB = featuredOrder.indexOf(b.name);

    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }

    if (indexA !== -1) {
      return -1;
    }

    if (indexB !== -1) {
      return 1;
    }

    return a.title.localeCompare(b.title);

  });


// AUTOMATIC GALLERY FILTERS
// THIS EXPORT WAS MISSING

export const artCategories = [
  ...new Set(
    artworks.map((art) => art.category)
  ),
].sort();


// DEFAULT EXPORT

export default artworks;