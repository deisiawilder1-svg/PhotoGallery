// wait until the HTML document has finished loading before executing the code inside
document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("photoGallery");
  const images = [
    // Add your image URLs here,
  ];

  images.forEach((src) => {
    const col = document.createElement("div");
    col.className = "col-md-4 gallery-item";

    const img = document.createElement("img");
    img.src = src;
    img.className = "img-fluid img-thumbnail";
    img.alt = "Gallery Image";

    col.appendChild(img);
    gallery.appendChild(col);
  });
});
