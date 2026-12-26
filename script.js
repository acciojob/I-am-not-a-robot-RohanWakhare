const imagesContainer = document.getElementById("images");
const resetBtn = document.getElementById("reset");
const verifyBtn = document.getElementById("verify");
const result = document.getElementById("para");

const imageUrls = [
    "https://picsum.photos/id/10/150",
    "https://picsum.photos/id/20/150",
    "https://picsum.photos/id/30/150",
    "https://picsum.photos/id/40/150",
    "https://picsum.photos/id/50/150"
];

let selectedImages = [];
let verified = false;

// Shuffle images randomly
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// Generate six images with one duplicate
function loadImages() {
    imagesContainer.innerHTML = "";

    const images = [...imageUrls];

    const duplicateIndex = Math.floor(Math.random() * 5);
    images.push(imageUrls[duplicateIndex]);

    shuffle(images);

    images.forEach((src, index) => {
        const img = document.createElement("img");

        img.src = src;
        img.