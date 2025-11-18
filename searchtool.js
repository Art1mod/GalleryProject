// =========================================================
// 1. DATA STRUCTURE (The "Class" concept using objects/array)
// =========================================================

const EXPLORE_DATA = [
    {
        id: 1,
        title: "Charles Bridge",
        location: "Prague",
        category: "Bridges",
        image: "img/mainpage/charlesbridge.jpg",
        description: "A historic bridge crossing the Vltava river in Prague, finished in the early 15th century. Adorned with 30 statues, it is a protected cultural monument."
    },
    {
        id: 2,
        title: "Prague Castle",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/mainpage/czechswitzerland.jpg",
        description: "The largest ancient castle in the world, a complex of palaces, churches, and gardens, serving as the office of the President of the Czech Republic."
    },
    {
        id: 3,
        title: "Spilberk Castle",
        location: "Brno",
        category: "Castles & Chateaux",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A royal castle and fortress in Brno, which later gained notoriety as a harsh civil prison. Today, it houses the Brno City Museum."
    },
    {
        id: 4,
        title: "Pravčice Gate",
        location: "Hřensko",
        category: "Natural Landmarks",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "The largest natural sandstone arch in Europe, located in Bohemian Switzerland National Park."
    },
    {
        id: 5,
        title: "St. Vitus Cathedral",
        location: "Prague",
        category: "Religious Sites",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A metropolitan cathedral in Prague, the largest and most important church in the country."
    },
    {
        id: 6,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A medieval astronomical clock on the Old Town Hall. It is the third-oldest astronomical clock in the world and the oldest one still operating."
    },
    {
        id: 7,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A medieval astronomical clock on the Old Town Hall. It is the third-oldest astronomical clock in the world and the oldest one still operating."
    },
    {
        id: 8,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A medieval astronomical clock on the Old Town Hall. It is the third-oldest astronomical clock in the world and the oldest one still operating."
    },
    {
        id: 9,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A medieval astronomical clock on the Old Town Hall. It is the third-oldest astronomical clock in the world and the oldest one still operating."
    },
    {
        id: 10,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/mainpage/vranovnaddyji.jpg",
        description: "A medieval astronomical clock on the Old Town Hall. It is the third-oldest astronomical clock in the world and the oldest one still operating."
    },
    
    // Add more data as needed...
];

// Automatically extract unique filter options
const LOCATIONS = [...new Set(EXPLORE_DATA.map(item => item.location))].sort();
const CATEGORIES = [...new Set(EXPLORE_DATA.map(item => item.category))].sort();


// =========================================================
// 2. DOM REFERENCES & STATE
// =========================================================

const locationFiltersEl = document.getElementById('location-filters');
const categoryFiltersEl = document.getElementById('category-filters');
const resultsListEl = document.getElementById('results-list');
const resultCountEl = document.getElementById('result-count');
const applyBtn = document.getElementById('apply-filters-btn');

let activeFilters = {
    location: [],
    category: []
};


// =========================================================
// 3. FILTERING & RENDERING LOGIC
// =========================================================

function generateFilters(dataArray, container, filterType) {
    container.innerHTML = '';
    
    dataArray.forEach(item => {
        const id = `${filterType}-${item.replace(/\s+/g, '-')}`;
        container.innerHTML += `
            <label for="${id}">
                <input type="checkbox" id="${id}" name="${filterType}" value="${item}" data-filter-type="${filterType}">
                ${item}
            </label>
        `;
    });
}

function renderResults(data) {
    resultsListEl.innerHTML = '';
    
    if (data.length === 0) {
        resultsListEl.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #555; padding: 50px;">No results found matching your criteria.</p>';
    }

    data.forEach(item => {
        const cardHTML = `
            <div class="result-card">
                <div class="card-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="card-details">
                    <h4>${item.title}</h4>
                    <p><strong>Location:</strong> ${item.location}</p>
                    <p><strong>Category:</strong> ${item.category}</p>
                    <p>${item.description.substring(0, 100)}...</p>
                </div>
            </div>
        `;
        resultsListEl.innerHTML += cardHTML;
    });
    
    resultCountEl.textContent = data.length;
}

function applyFilters() {
    let filteredData = EXPLORE_DATA.filter(item => {
        // Pass if no filters are selected OR if the item's property is in the active filters list
        const passesLocation = activeFilters.location.length === 0 || activeFilters.location.includes(item.location);
        const passesCategory = activeFilters.category.length === 0 || activeFilters.category.includes(item.category);
        
        return passesLocation && passesCategory;
    });
    
    renderResults(filteredData);
}

function handleFilterChange(e) {
    if (e.target.type === 'checkbox') {
        const type = e.target.getAttribute('data-filter-type');
        const value = e.target.value;
        
        if (e.target.checked) {
            activeFilters[type].push(value);
        } else {
            activeFilters[type] = activeFilters[type].filter(v => v !== value);
        }
    }
}


// =========================================================
// 4. INITIALIZATION
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Generate the filter options in the sidebar
    generateFilters(LOCATIONS, locationFiltersEl, 'location');
    generateFilters(CATEGORIES, categoryFiltersEl, 'category');
    
    // 2. Initial render of all results
    applyFilters();
    
    // 3. Attach event listeners
    locationFiltersEl.addEventListener('change', handleFilterChange);
    categoryFiltersEl.addEventListener('change', handleFilterChange);
    applyBtn.addEventListener('click', applyFilters); 
});