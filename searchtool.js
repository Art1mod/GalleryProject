// =========================================================
// 1. DATA STRUCTURE (The "Class" concept using objects/array)
// =========================================================

const EXPLORE_DATA = [
    {
        id: 1,
        title: "Charles Bridge",
        location: "Prague",
        category: "Bridges",
        image: "img/attractions/charles-bridge-1.jpg",
        description: 
            `
            A 14th-century stone span in Prague, it links the Old Town 
            with the Lesser Quarter across the Vltava River. Known for 
            its Baroque statues, Gothic towers, lively performers, and 
            centuries of legends, it offers sweeping views of the castle, 
            riverbanks, and historic skyline, attracting crowds from sunrise 
            to nightfall as a symbol of the city’s enduring charm and cultural vitality.
            `
    },
    {
        id: 2,
        title: "Prague Castle",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/attractions/prague-castle-1.jpg",
        description: 
        `
        A vast complex of palaces, churches, and gardens, 
        it has long served as the seat of Bohemian kings, emperors, and presidents. 
        Dominating the city skyline, it blends Romanesque, Gothic, 
        and Baroque styles around the grand St. Vitus Cathedral. As the world’s largest ancient castle, 
        it embodies Czech history and offers sweeping views over the Vltava and red rooftops.
        `
    },
    {
        id: 3,
        title: "Spilberk Castle",
        location: "Brno",
        category: "Castles & Chateaux",
        image: "",
        description: "A royal castle and fortress in Brno, which later gained notoriety as a harsh civil prison. Today, it houses the Brno City Museum."
    },
    {
        id: 4,
        title: "Pravčice Gate",
        location: "Hřensko",
        category: "Natural Landmarks",
        image: "",
        description: "The largest natural sandstone arch in Europe, located in Bohemian Switzerland National Park."
    },
    {
        id: 5,
        title: "St. Vitus Cathedral",
        location: "Prague",
        category: "Religious Sites",
        image: "",
        description: "A metropolitan cathedral in Prague, the largest and most important church in the country."
    },
    {
        id: 6,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "",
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

/**/ 
const resultsFeedEl = document.querySelector('.results-feed');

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
                    
                    <a href="details.html?id=${item.id}" class="landmark-link">
                        <h4>${item.title}</h4>
                    </a>

                    <p><strong>Location:</strong> ${item.location}</p>
                    <p><strong>Category:</strong> ${item.category}</p>
                    <p>${item.description.substring(0, 460)}</p> 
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