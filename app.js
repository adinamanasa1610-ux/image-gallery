const images = [
    "images/nature1.jpg",
    "images/nature2.jpg",
    "images/city1.jpg",
    "images/city2.jpg",
    "images/animal1.jpg",
    "images/animal2.jpg"
];

let currentIndex = 0;

function openLightbox(index) {

    currentIndex = index;

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightbox-img").src =
        images[currentIndex];
}

function closeLightbox() {

    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {

    currentIndex += direction;

    if(currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    if(currentIndex >= images.length) {
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src =
        images[currentIndex];
}

function filterImages(category) {

    const galleryImages =
        document.querySelectorAll(".image");

    galleryImages.forEach(image => {

        if(category === "all") {
            image.style.display = "block";
        }

        else if(image.classList.contains(category)) {
            image.style.display = "block";
        }

        else {
            image.style.display = "none";
        }
    });
}