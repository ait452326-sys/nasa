// Sample Mock Data to replicate NASA's actual grid content feeds
const nasaArticles = [
    {
        title: "NASA Outlines Preliminary Artemis III Mission Plans",
        tag: "4 Min Read",
        img: "https://images-assets.nasa.gov/image/NHQ202211160013/NHQ202211160013~thumb.jpg",
        desc: "Engineers outline strategies for managing flight trajectories and surface systems near the lunar South Pole."
    },
    {
        title: "Perseverance Rover Snaps Selfie in Mars' Western Frontier",
        tag: "6 Min Read",
        img: "https://images-assets.nasa.gov/image/PIA24419/PIA24419~thumb.jpg",
        desc: "The robotic geologist captures a clear panorama view of sediment collection tubes safely deposited on the surface."
    },
    {
        title: "James Webb Telescope Reveals Dazzling Deep Field Sky",
        tag: "3 Min Read",
        img: "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001435/GSFC_20171208_Archive_e001435~thumb.jpg",
        desc: " Webb captures an unprecendented look at thousands of young galaxies cluster together across time and space."
    },

    {
        title: "NASA Draws on Industry for Mars Telecommunications Network",
        tag: "3 Min Read",
        img: "https://images-assets.nasa.gov/image/PIA25656/PIA25656~thumb.jpg",
        desc: "Commercial partnerships seek payload optimizations for high-throughput space relay capabilities."
    },
    // {
    //     title: "What's Up Skywatching Tips from NASA Team",
    //     tag: "Video Profile",
    //     img: "https://images-assets.nasa.gov/image/hubble-captures-vivid-auroras-in-jupiters-atmosphere_28011116745_o/hubble-captures-vivid-auroras-in-jupiters-atmosphere_28011116745_o~thumb.jpg",
    //     desc: "Look into the night horizon to spot planetary alignment tracks visible throughout this month."
    // }
];

// Dynamically Render Grid Elements
const gridContainer = document.getElementById('news-grid');

function renderCards(articles) {
    gridContainer.innerHTML = ""; // Clear existing fallback
    articles.forEach(item => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('news-card');

        cardElement.innerHTML = `
            <div class="card-img" style="background-image: url('${item.img}');"></div>
            <div class="card-body">
                <span class="card-tag">${item.tag}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        gridContainer.appendChild(cardElement);
    });
}

// Interactive UI: Light / Dark Mode Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// Simple local search matching logic
const searchInput = document.getElementById('search-bar');
searchInput.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase();
    const filteredArticles = nasaArticles.filter(art => 
        art.title.toLowerCase().includes(value) || art.desc.toLowerCase().includes(value)
    );
    renderCards(filteredArticles);
});

// Initialize on page run
renderCards(nasaArticles);