document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("photoGallery");
  const images = [
    "https://www.magnific.com/free-photo/golden-sunset-tropical-beach-with-palm-trees_273925893.htm#fromView=keyword&page=1&position=2&uuid=9e401878-670a-49da-b4b0-508ae444c33a&track=ais_hybrid&query=Sunset",
    "https://www.magnific.com/free-photo/colorful-sky-after-sunset_27573012.htm#fromView=keyword&page=1&position=6&uuid=9e401878-670a-49da-b4b0-508ae444c33a&track=ais_hybrid&query=Sunset",
    "https://www.magnific.com/free-photo/beautiful-tropical-beach-sea-ocean-with-coconut-palm-tree-sunrise-time_3531237.htm#fromView=keyword&page=1&position=14&uuid=9e401878-670a-49da-b4b0-508ae444c33a&track=ais_hybrid&query=Sunset",
    "https://www.magnific.com/free-photo/sunset-sea_1286267.htm#fromView=keyword&page=1&position=23&uuid=9e401878-670a-49da-b4b0-508ae444c33a&track=ais_hybrid&query=Sunset",
    "https://www.magnific.com/premium-photo/beautiful-shot-beach-seashore-with-scenery-sunset-evening-sky_169520260.htm#fromView=keyword&page=1&position=29&uuid=9e401878-670a-49da-b4b0-508ae444c33a&track=ais_hybrid&query=Sunset",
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
