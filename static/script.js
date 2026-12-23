// Select HTML elements
const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const uploadForm = document.getElementById("uploadForm");
const loading = document.getElementById("loading");

// Preview selected image
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function (e) {

            previewImage.src = e.target.result;
            previewImage.style.display = "block";

        };

        reader.readAsDataURL(file);

    }

});

// Show loading message when form is submitted
uploadForm.addEventListener("submit", function (event) {

    const file = imageInput.files[0];

    if (!file) {

        alert("Please select an image first.");
        event.preventDefault();
        return;

    }

    loading.style.display = "block";

});

// Drag and Drop Upload
const container = document.querySelector(".container");

container.addEventListener("dragover", function (event) {

    event.preventDefault();
    container.style.border = "3px dashed #2196F3";

});

container.addEventListener("dragleave", function () {

    container.style.border = "none";

});

container.addEventListener("drop", function (event) {

    event.preventDefault();

    container.style.border = "none";

    const files = event.dataTransfer.files;

    if (files.length > 0) {

        imageInput.files = files;

        const reader = new FileReader();

        reader.onload = function (e) {

            previewImage.src = e.target.result;
            previewImage.style.display = "block";

        };

        reader.readAsDataURL(files[0]);

    }

});

// Success message after page reload
window.addEventListener("load", function () {

    const outputImage = document.querySelector(".output-image");

    if (outputImage) {

        loading.style.display = "none";

        alert("✅ Background removed successfully!");

    }

});