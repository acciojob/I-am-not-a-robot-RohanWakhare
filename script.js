verifyBtn.addEventListener("click", function () {
    if (selectedImages.length === 2) {
        const firstImage = selectedImages[0].dataset.image;
        const secondImage = selectedImages[1].dataset.image;

        if (firstImage === secondImage) {
            result.textContent = "You are a human. Congratulations!";
        } else {
            result.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
        }

        verifyBtn.style.display = "none";
        verified = true;
    }
});