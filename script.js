
const gif = document.getElementById('gif');
const mediaSection = document.getElementById('medya');

function showGif() {
    mediaSection.hidden = false;
}

if (gif.complete && gif.naturalWidth > 0) {
    showGif();
} else {
    gif.addEventListener('load', showGif);
}
