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

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function loadImages() {
    const images = [...imageUrls];

    const duplicateIndex = Math.floor(Math.random() * images.length);
    images.push(images[duplicateIndex]);

    shuffle(images);

    imagesContainer.innerHTML = "";

    images.forEach((src) => {
        const img = document.createElement("img");

        img.src = src;
        img.dataset.image = src;
        img.style.cursor = "pointer";

        img.addEventListener("click", function () {
            selectImage(img);
        });

        imagesContainer.appendChild(img);
    });
}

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

resetBtn.addEventListener("click", function () {
    selectedImages = [];
    verified = false;

    document.querySelectorAll("#images img").forEach((img) => {
        img.classList.remove("selected");
    });

    resetBtn.style.display = "none";
    verifyBtn.style.display = "none";
    result.textContent = "";
});

verifyBtn.addEventListener("click", function () {
    if (selectedImages.length !== 2) return;

    const firstImage = selectedImages[0].dataset.image;
    const secondImage = selectedImages[1].dataset.image;

    if (firstImage === secondImage) {
        result.textContent = "You are a human. Congratulations!";
    } else {
        result.textContent =
            "We can't verify you as a human. You selected the non-identical tiles.";
    }

    verifyBtn.style.display = "none";
    verified = true;
});

resetBtn.style.display = "none";
verifyBtn.style.display = "none";

loadImages();