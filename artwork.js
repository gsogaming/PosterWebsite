const artworks = {
  "Ambrosia_Postcard_landscape.jpg": {
    title: "Ambrosia",
    collection: "Postcard Studies",
  },
  "Boobie_Ike_landscape.jpg": {
    title: "Boobie Ike",
    collection: "Character Studies",
  },
  "Brian_Heder_landscape.jpg": {
    title: "Brian Heder",
    collection: "Character Studies",
  },
  "Cal_Hampton_landscape.jpg": {
    title: "Cal Hampton",
    collection: "Character Studies",
  },
  "DreQuan_Priest_landscape.jpg": {
    title: "DreQuan Priest",
    collection: "Character Studies",
  },
  "Grassrivers_Postcard_landscape.jpg": {
    title: "Grassrivers",
    collection: "Postcard Studies",
  },
  "Jason_and_Lucia_01_landscape.jpg": {
    title: "Jason & Lucia I",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_01_With_Logos_landscape.jpg": {
    title: "Logo Study I",
    collection: "Archive Preview",
  },
  "Jason_and_Lucia_02_landscape.jpg": {
    title: "Jason & Lucia II",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_02_With_Logos_landscape.jpg": {
    title: "Logo Study II",
    collection: "Archive Preview",
  },
  "Jason_and_Lucia_03_landscape.jpg": {
    title: "Jason & Lucia III",
    collection: "Neon Vice",
  },
  "Jason_and_Lucia_03_With_Logos_landscape.jpg": {
    title: "Logo Study III",
    collection: "Archive Preview",
  },
  "Jason_and_Lucia_Motel_landscape.jpg": {
    title: "Motel Scene",
    collection: "Midnight Streets",
  },
  "Leonida_Keys_Postcard_landscape.jpg": {
    title: "Leonida Keys",
    collection: "Postcard Studies",
  },
  "Mount_Kalaga_National_Park_Postcard_landscape.jpg": {
    title: "Mount Kalaga",
    collection: "Postcard Studies",
  },
  "Official_Cover_Art_landscape.jpg": {
    title: "Cover Study",
    collection: "Open World Icons",
  },
  "Pic1.jpg": {
    title: "Sunset Edition",
    collection: "Neon Vice",
  },
  "Pic2.jpg": {
    title: "Collector Spread",
    collection: "Open World Icons",
  },
  "Pic3.png": {
    title: "Limited Vertical",
    collection: "Limited Print Preview",
  },
  "Port_Gellhorn_Postcard_landscape.jpg": {
    title: "Port Gellhorn",
    collection: "Postcard Studies",
  },
  "Raul_Bautista_landscape.jpg": {
    title: "Raul Bautista",
    collection: "Character Studies",
  },
  "Real_Dimez_landscape.jpg": {
    title: "Real Dimez",
    collection: "Character Studies",
  },
  "Vice_City_Postcard_landscape.jpg": {
    title: "Vice City",
    collection: "Postcard Studies",
  },
};

const params = new URLSearchParams(window.location.search);
const requestedWork = params.get("work") || "Pic3.png";
const artwork = artworks[requestedWork] || artworks["Pic3.png"];

const artworkImage = document.querySelector("#artworkImage");
const artworkTitle = document.querySelector("#artworkTitle");
const artworkCollection = document.querySelector("#artworkCollection");
const artworkDescription = document.querySelector("#artworkDescription");

if (artworkImage && artworkTitle && artworkCollection && artworkDescription) {
  artworkImage.src = `img/${requestedWork in artworks ? requestedWork : "Pic3.png"}`;
  artworkImage.alt = `${artwork.title} artwork preview`;
  artworkTitle.textContent = artwork.title;
  artworkCollection.textContent = artwork.collection;
  artworkDescription.textContent =
    "View the artwork at collector scale before print purchasing is enabled. Sizes, edition notes, and pricing are placeholders for the future shop flow.";
  document.title = `${artwork.title} | Frame Six`;

  artworkImage.addEventListener("load", () => {
    artworkImage
      .closest(".artwork-frame")
      ?.classList.toggle("is-portrait", artworkImage.naturalHeight > artworkImage.naturalWidth);
  });
}

document.querySelectorAll(".size-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".size-option").forEach((item) => item.classList.remove("is-selected"));
    option.classList.add("is-selected");
  });
});
