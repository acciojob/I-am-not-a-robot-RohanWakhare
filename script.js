//your code here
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

// Shuffle array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Create images
function loadImages() {
    imagesContainer.innerHTML = "";

    const images = [...imageUrls];

    // Randomly choose one duplicate
    const duplicateIndex = Math.floor(Math.random() * 5);
    images.push(imageUrls[duplicateIndex]);

    shuffle(images);

    images.forEach((src, index) => {
        const img = document.createElement("img");

        img.src = src;
        img.dataset.image = src;
        img.dataset.index = index;

        img.addEventListener("click", function () {
            selectImage(img);
        });

        imagesContainer.appendChild(img);
    });
}

// Select image
function selectImage(img) {
    if (verified) return;

    if (selectedImages.includes(img)) return;

    if (selectedImages.length >= 2) return;

    selectedImages.push(img);
    img.classList.add("selected");

    resetBtn.style.display = "inline-block";

    if (selectedImages.length === 2) {
        verifyBtn.style.display = "inline-block";
    }
}

// Reset selection
resetBtn.addEventListener("click", function () {
    selectedImages = [];
    verified = false;

    document.querySelectorAll("#images img").forEach(img => {
        img.classList.remove("selected");
    });

    resetBtn.style.display = "none";
    verifyBtn.style.display = "none";
    result.textContent = "";
});

// Verify images
verifyBtn.addEventListener("click", function