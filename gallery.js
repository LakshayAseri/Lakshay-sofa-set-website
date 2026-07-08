// Get the category from the URL
const params = new URLSearchParams(window.location.search);
const category = params.get("category");
const matchedCategory = Object.keys(galleries).find(
    key => key.toLowerCase() === category?.toLowerCase()
);

// Get HTML elements
const title = document.getElementById("gallery-title");
const gallery = document.getElementById("gallery");

// Check if the category exists
if (!matchedCategory) {
    title.innerText = "Category Not Found";
    gallery.innerHTML = "<p>No images available.</p>";
} else {
    const categoryNames = {
        Lshape: "L-Shape Sofa Collection",
        BedCushioning: "Bed Cushioning Collection",
        WoodenSofa: "Wooden Sofa Collection",
        Mattresses: "Premium Mattress Collection",
        ThreeSeater: "3 Seater Sofa Collection",
        SofaCumBed: "Sofa Cum Bed Collection",
        Accessories: "Accessories Collection"
    };

    title.innerText = categoryNames[matchedCategory] || matchedCategory;

    galleries[matchedCategory].forEach(url => {
        const img = document.createElement("img");
        img.src = url;
        img.alt = matchedCategory;
        img.className = "gallery-image";

        gallery.appendChild(img);
    });
}