console.log("script loaded")
const apiKey = "0PdFCh4fwY0skJLUFJctzEZ2rTWjKV60";

const searchButton = document.getElementById("search-button");
const searchInput = document.getElementById("search-input");
const gifContainer = document.getElementById("gifContainer");

// load trending GIFs on page load
window.addEventListener("load", () => {
    fetchTrendingGIFs();
});

// search button click
searchButton.addEventListener("click", () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm !== "") {
        searchGIFs(searchTerm);
    }
});

// fetch trending GIFs
 async function fetchTrendingGIFs() {
    const url = `https://api.giphy.com/v1/gifs/trending?api_key=${apiKey}&limit=12`;

    try{
        const response = await fetch(url);
        const data = await response.json();
        displayGIFs(data.data);
    } catch (error) {
        console.error("Error fetching trending GIFs:", error);
    }
}

// search GIFs
async function searchGIFs(searchTerm) {
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${searchTerm}&limit=12`;

    try{
        const response = await fetch(url);
        const data = await response.json();
        displayGIFs(data.data);
    } catch (error) {
        console.error("Error searching GIFs:", error);
    }
}

// display GIFs
function displayGIFs(gifs) {
    gifContainer.innerHTML = ""; // clear previous results

    gifs.forEach(gif => {
        const gifCard = document.createElement("div");
        gifCard.classList.add("gif-card");

        gifCard.innerHTML = `
          <img src="${gif.images.fixed_height.url}" alt="${gif.title}">
          <div class= "gif-info">
            <p> ${gif.title || "No Title"} </p>
          </div>
         `;
      
      gifCard.addEventListener("click", () => {
            window.open(gif.url, "_blank");
        });


    gifContainer.appendChild(gifCard);
        
    });
}