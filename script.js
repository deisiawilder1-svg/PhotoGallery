// wait until the HTML document has finished loading before executing the code inside
document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("photoGallery");
  const images = [
    // Add your image URLs here,
    "images/sunset_pic_1.jpg",
    "images/sunset_pic_2.jpg",
    "images/sunset_pic_3.jpg",
    "https://plus.unsplash.com/premium_photo-1692282102639-233ec9f24468?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1616254718298-5a9dd2fcc6f0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1683797468363-eb4cc280a6a2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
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
