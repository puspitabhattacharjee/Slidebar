// List of your image filenames
const images = ['img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg', 'img5.jpg'];
let currentIndex = 0;
const app = document.getElementById('app');

document.getElementById('magic-button').addEventListener('click', function() {
    renderImage();
});

function renderImage() {
    app.innerHTML = `
        <img src="${images[currentIndex]}" alt="Slide ${currentIndex + 1}">
        <br>
        <button id="next-button">Next Magic Button</button>
    `;
    
    document.getElementById('next-button').addEventListener('click', function() {
        currentIndex++;
        if (currentIndex < images.length) {
            renderImage();
        } else {
            app.innerHTML = "<h1>You've reached the end!</h1>";
        }
    });
}