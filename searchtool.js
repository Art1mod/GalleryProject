/**
 * Main data array acting as the application's local database.
 * Each object represents a unique landmark with properties used for rendering and filtering.
 */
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
        title: "St. Vitus Cathedral",
        location: "Prague",
        category: "Religious Sites",
        image: "img/attractions/st-vitus-cathedral-1.jpg",
        description: 
        `
        A Gothic masterpiece located within Prague Castle, 
        it is the spiritual heart of the country. This stunning cathedral 
        contains the tombs of Bohemian kings and the Holy Roman Emperors, 
        featuring beautiful stained glass and the crown jewels chamber.
        `
    },
    {
        id: 4,
        title: "Old Town Square",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/old-town-square-1.jpg",
        description: 
        `
        The historic heart of Prague, surrounded by baroque buildings, 
        Gothic churches, and lively street performers. It serves as the 
        main meeting point for tourists and locals alike, offering 
        a perfect blend of architectural beauty and vibrant city atmosphere.
        `
    },
    {
        id: 5,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/astronomical-clock-1.jpg",
        description: 
        `
        A medieval marvel on the Old Town Hall, installed in 1410. 
        Crowds gather hourly to watch the "Walk of the Apostles" 
        and moving statues. It displays time, date, and astronomical 
        positions, representing a masterpiece of science and art.
        `
    },
    {
        id: 6,
        title: "Wenceslas Square",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/wenceslas-square-1.jpg",
        description: 
        `
        The main commercial and cultural boulevard of the New Town. 
        Dominated by the National Museum and the statue of St. Wenceslas, 
        it has been the site of many historic events, demonstrations, 
        and celebrations, lined with shops, hotels, and restaurants.
        `
    },
    {
        id: 7,
        title: "The Jewish Quarter",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/jewish-quarter-1.jpg",
        description: 
        `
        Also known as Josefov, this district preserves centuries of history. 
        It features historic synagogues, the Jewish Ceremonial Hall, 
        and the hauntingly beautiful Old Jewish Cemetery, offering a deep 
        insight into the heritage and hardships of Prague's Jewish community.
        `
    },
    {
        id: 8,
        title: "Vyšehrad",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/attractions/vysehrad-1.jpg",
        description: 
        `
        A historic fort located on a hill over the Vltava River. 
        It offers a peaceful escape with a beautiful basilica, 
        parks, and a cemetery for famous Czechs. The walls provide 
        stunning, panoramic views of the city away from the main crowds.
        `
    },
    {
        id: 9,
        title: "Strahov Monastery",
        location: "Prague",
        category: "Religious Sites",
        image: "img/attractions/strahov-monastery-1.jpg",
        description: 
        `
        A Premonstratensian abbey founded in 1143, famous for its 
        magnificent Baroque library halls with ceiling frescoes. 
        Located near Petřín Hill, it also offers a picture gallery 
        and some of the best panoramic vistas of the city below.
        `
    },
    {
        id: 10,
        title: "The Dancing House",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/dancing-house-1.jpg",
        description: 
        `
        A striking example of deconstructivist architecture by Frank Gehry. 
        Resembling a pair of dancers, it stands out among the historic 
        buildings along the riverfront. It houses offices, a gallery, 
        and a top-floor restaurant with great city views.
        `
    },
    {
        id: 11,
        title: "Petřín Tower",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/petrin-tower-1.jpg",
        description: 
        `
        Built as a mini version of the Eiffel Tower for the 1891 Exhibition. 
        Standing atop Petřín Hill, it requires a climb of 299 steps 
        but rewards visitors with the most expansive views of Prague, 
        the river, and on clear days, distant mountains.
        `
    },
    {
        id: 12,
        title: "Golden Lane",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/attractions/golden-lane-1.jpg",
        description: 
        `
        A picturesque street of tiny, colorful houses within the Castle complex. 
        Originally built for castle guards, it later housed goldsmiths 
        and the writer Franz Kafka. Today, the small shops display 
        medieval armor, textiles, and souvenirs in a fairytale setting.
        `
    },
    {
        id: 13,
        title: "Karlštejn Castle",
        location: "Karlštejn",
        category: "Castles & Chateaux",
        image: "img/attractions/karlstejn-castle-1.jpg",
        description: 
        `
        A majestic Gothic fortress founded by Emperor Charles IV 
        to safeguard the Imperial Crown Jewels and holy relics. 
        Perched on a hill surrounded by forests, it is one of the 
        most visited and photogenic castles in the Czech Republic.
        `
    },
    {
        id: 14,
        title: "Hluboká Castle",
        location: "Hluboká nad Vltavou",
        category: "Castles & Chateaux",
        image: "img/attractions/hluboka-castle-1.jpg",
        description: 
        `
        A stunning white Neo-Gothic chateau inspired by Windsor Castle. 
        With its romantic towers, intricate wood carvings, and vast 
        English park, it is often considered the most beautiful 
        "fairytale" castle in the country, popular for weddings and tours.
        `
    },
    {
        id: 15,
        title: "Konopiště Chateau",
        location: "Benešov",
        category: "Castles & Chateaux",
        image: "img/attractions/konopiste-chateau-1.jpg",
        description: 
        `
        The last residence of Archduke Franz Ferdinand of Austria. 
        Famous for its massive collection of hunting trophies, armory, 
        and beautiful rose gardens. The chateau offers a glimpse into 
        the life of the heir to the throne before World War I.
        `
    },
    {
        id: 16,
        title: "Lednice Chateau",
        location: "Lednice",
        category: "Castles & Chateaux",
        image: "img/attractions/lednice-chateau-1.jpg",
        description: 
        `
        A magnificent neo-Gothic palace set in a UNESCO-listed landscape. 
        It features a historic tropical greenhouse, a minaret, and 
        extensive gardens connecting it to Valtice. A masterpiece of 
        landscape architecture and romantic design in South Moravia.
        `
    },
    {
        id: 17,
        title: "Křivoklát Castle",
        location: "Křivoklát",
        category: "Castles & Chateaux",
        image: "img/attractions/krivoklat-castle-1.jpg",
        description: 
        `
        One of the oldest and most significant royal castles, hidden 
        in deep protected forests. It served as a hunting lodge and 
        a prison. Its authentic Gothic interiors and massive tower 
        offer a journey back to the Middle Ages.
        `
    },
    {
        id: 18,
        title: "Pernštejn Castle",
        location: "Nedvědice",
        category: "Castles & Chateaux",
        image: "img/attractions/pernstejn-castle-1.jpg",
        description: 
        `
        Known as the "Marble Castle," this Gothic fortress retains 
        its original medieval layout. Built on a rock, it was never 
        conquered, preserving its imposing walls and towers. It is 
        a prime example of fortified medieval architecture.
        `
    },
    {
        id: 19,
        title: "Bouzov Castle",
        location: "Bouzov",
        category: "Castles & Chateaux",
        image: "img/attractions/bouzov-castle-1.jpg",
        description: 
        `
        A romantic castle with drawbridges, bay windows, and turrets. 
        Though originally medieval, it was rebuilt in the 19th century 
        by the Teutonic Order. Its fairytale appearance makes it 
        a favorite location for filming movies and fairy tales.
        `
    },
    {
        id: 20,
        title: "Červená Lhota Chateau",
        location: "Červená Lhota",
        category: "Castles & Chateaux",
        image: "img/attractions/cervena-lhota-1.jpg",
        description: 
        `
        A unique Renaissance chateau known for its bright red facade. 
        It stands on a rocky island in the middle of a pond, accessed 
        by a stone bridge. The picturesque reflection in the water 
        makes it one of the most photogenic spots in the region.
        `
    },
    {
        id: 21,
        title: "Loket Castle",
        location: "Loket",
        category: "Castles & Chateaux",
        image: "img/attractions/loket-castle-1.jpg",
        description: 
        `
        A massive 12th-century stone castle perched on a granite rock, 
        surrounded on three sides by the Ohře River. It guards the 
        entrance to the town and houses a torture museum and 
        exhibitions on porcelain, reflecting the region's history.
        `
    },
    {
        id: 22,
        title: "Valtice Chateau",
        location: "Valtice",
        category: "Castles & Chateaux",
        image: "img/attractions/valtice-chateau-1.jpg",
        description: 
        `
        The baroque residence of the Liechtenstein family and sister 
        palace to Lednice. It is the capital of Czech wine country, 
        housing the "Salon of Wines" in its vast cellars, where 
        visitors can taste the best wines of the Czech Republic.
        `
    },
    {
        id: 23,
        title: "Kroměříž Palace",
        location: "Kroměříž",
        category: "Castles & Chateaux",
        image: "img/attractions/kromeriz-palace-1.jpg",
        description: 
        `
        A grand Baroque archbishop's palace with a UNESCO listing. 
        It is famous for its incredibly preserved Pleasure Gardens 
        and an art gallery containing works by Titian. A prime example 
        of European aristocratic residence and garden design.
        `
    },
    {
        id: 24,
        title: "Trosky Castle",
        location: "Bohemian Paradise",
        category: "Castles & Chateaux",
        image: "img/attractions/trosky-castle-1.jpg",
        description: 
        `
        The iconic ruins of a castle built on two separate volcanic plugs. 
        The towers, named "Baba" (Old Woman) and "Panna" (Virgin), 
        dominate the landscape, offering incredible views of the 
        Bohemian Paradise region and its sandstone formations.
        `
    },
    {
        id: 25,
        title: "Litomyšl Castle",
        location: "Litomyšl",
        category: "Castles & Chateaux",
        image: "img/attractions/litomysl-castle-1.jpg",
        description: 
        `
        A UNESCO-listed Renaissance arcade castle covered in unique 
        sgraffito art. It is the birthplace of composer Bedřich Smetana 
        and features a rare preserved baroque theater. A jewel of 
        architecture and music history in East Bohemia.
        `
    },
    {
        id: 26,
        title: "Český Krumlov",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/cesky-krumlov-1.jpg",
        description: 
        `
        A UNESCO gem with a stunningly preserved medieval center. 
        Built around a meandering bend in the Vltava River, it is 
        dominated by a massive castle complex. The winding streets 
        and Renaissance houses create a magical, time-capsule atmosphere.
        `
    },
    {
        id: 27,
        title: "Kutná Hora",
        location: "Central Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/kutna-hora-1.jpg",
        description: 
        `
        Once a silver mining hub rivaling Prague's power. The historic 
        center is a UNESCO site, home to the majestic St. Barbara's 
        Cathedral and the Italian Court. It offers a deep dive into 
        medieval wealth, industry, and religious history.
        `
    },
    {
        id: 28,
        title: "Karlovy Vary",
        location: "West Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/karlovy-vary-1.jpg",
        description: 
        `
        The country's most famous spa town, founded by Charles IV. 
        Known for its elegant colonnades, hot thermal springs, and 
        colorful architecture. It hosts an international film festival 
        and is the home of Becherovka liqueur and spa wafers.
        `
    },
    {
        id: 29,
        title: "Telč",
        location: "Vysočina",
        category: "Historic Towns & Squares",
        image: "img/attractions/telc-1.jpg",
        description: 
        `
        A UNESCO World Heritage site famous for its picturesque town square. 
        Pastel-colored Renaissance and Baroque houses with high gables 
        line the center, surrounded by fish ponds and a chateau, 
        creating one of the most perfect historic scenes in Europe.
        `
    },
    {
        id: 30,
        title: "Olomouc",
        location: "Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/olomouc-1.jpg",
        description: 
        `
        A beautiful, underrated city serving as the spiritual heart of Moravia. 
        It features the UNESCO-listed Holy Trinity Column, baroque fountains, 
        and its own astronomical clock. The city has a vibrant student 
        atmosphere and rich religious history.
        `
    },
    {
        id: 31,
        title: "Brno",
        location: "South Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/brno-1.jpg",
        description: 
        `
        The second-largest city in Czechia, known for modernist architecture 
        like Villa Tugendhat and the imposing Špilberk Castle. 
        It offers a lively cafe culture, underground labyrinths, 
        and serves as the gateway to the Moravian wine region.
        `
    },
    {
        id: 32,
        title: "Holašovice",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/holasovice-1.jpg",
        description: 
        `
        A uniquely preserved village listed by UNESCO. It showcases the 
        "South Bohemian Folk Baroque" style from the 19th century. 
        The layout of 22 farmsteads around a central green remains 
        virtually unchanged, offering a look at rural traditions.
        `
    },
    {
        id: 33,
        title: "Pilsen (Plzeň)",
        location: "West Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/pilsen-1.jpg",
        description: 
        `
        The birthplace of Pilsner beer and home to Pilsner Urquell. 
        The city features a massive main square with the tall St. Bartholomew 
        Cathedral and the Great Synagogue. A must-visit destination 
        for beer lovers and history enthusiasts alike.
        `
    },
    {
        id: 34,
        title: "Mikulov",
        location: "South Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/mikulov-1.jpg",
        description: 
        `
        A scenic town in the heart of the wine region, nestled under the Pálava hills. 
        Dominated by a large baroque chateau and the pilgrimage site 
        of Svatý Kopeček (Holy Hill), it combines Jewish history, 
        wine culture, and breathtaking natural landscapes.
        `
    },
    {
        id: 35,
        title: "Třeboň",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/trebon-1.jpg",
        description: 
        `
        A historic spa town surrounded by a UNESCO biosphere of medieval 
        fishponds. Famous for its Renaissance chateau, carp cuisine, 
        and Schwarzenberg Tomb. A peaceful destination for cycling, 
        nature walks, and relaxing spa treatments.
        `
    },
    {
        id: 36,
        title: "Znojmo",
        location: "South Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/znojmo-1.jpg",
        description: 
        `
        A historic royal city perched above the Dyje River valley. 
        Known for its extensive underground catacombs, Romanesque rotunda, 
        and wine production. The town offers medieval charm with 
        stunning views of the national park borders.
        `
    },
    {
        id: 37,
        title: "České Budějovice",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/ceske-budejovice-1.jpg",
        description: 
        `
        The regional capital and original home of Budweiser beer. 
        It features one of the largest town squares in Europe, 
        flanked by the Black Tower. A vibrant city blending 
        industrial heritage with historic architecture and river paths.
        `
    },
    {
        id: 38,
        title: "Bohemian Switzerland",
        location: "North Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/bohemian-switzerland-1.jpg",
        description: 
        `
        A national park famous for the Pravčická Gate, Europe's largest 
        sandstone arch. The landscape features deep gorges, wild forests, 
        and dramatic rock formations. A paradise for hikers and 
        photographers seeking rugged natural beauty.
        `
    },
    {
        id: 39,
        title: "Moravian Karst",
        location: "Moravia",
        category: "Natural Landmarks",
        image: "img/attractions/moravian-karst-1.jpg",
        description: 
        `
        A protected nature reserve with over 1,100 caverns and gorges. 
        Visitors can explore the Punkva Caves with an underground river 
        boat ride and gaze into the Macocha Abyss. It is the most 
        important karst area in Central Europe.
        `
    },
    {
        id: 40,
        title: "Adršpach-Teplice Rocks",
        location: "North East Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/adrspach-rocks-1.jpg",
        description: 
        `
        A massive "rock city" of bizarre sandstone formations. 
        Towering rock pillars, narrow crevices, and waterfalls create 
        a labyrinthine world. The dramatic scenery has been used 
        as a filming location for fantasy movies like Narnia.
        `
    },
    {
        id: 41,
        title: "Krkonoše National Park",
        location: "North Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/krkonose-1.jpg",
        description: 
        `
        The highest mountain range in the country, home to Mount Sněžka. 
        It features alpine tundra, waterfalls, and glacial corries. 
        Popular for skiing in winter and hiking in summer, offering 
        unique biodiversity and sweeping mountain vistas.
        `
    },
    {
        id: 42,
        title: "Šumava National Park",
        location: "South Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/sumava-1.jpg",
        description: 
        `
        Known as the "Green Roof of Europe," this vast forested range 
        borders Germany. It is famous for glacial lakes, peat bogs, 
        and the Vltava river source. An ideal destination for 
        cycling, cross-country skiing, and pristine nature.
        `
    },
    {
        id: 43,
        title: "Bohemian Paradise",
        location: "North Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/bohemian-paradise-1.jpg",
        description: 
        `
        The first nature reserve in the country, a UNESCO Geopark. 
        It features "rock cities" like Prachov Rocks and romantic 
        ruins blending into the landscape. A fairytale region of 
        sandstone pillars, pine forests, and historic castles.
        `
    },
    {
        id: 44,
        title: "Sedlec Ossuary",
        location: "Kutná Hora",
        category: "Religious Sites",
        image: "img/attractions/sedlec-ossuary-1.jpg",
        description: 
        `
        Known as the "Bone Church," this small Gothic chapel is unique. 
        The interior is decorated with the artistically arranged bones 
        of over 40,000 people, including a massive chandelier. 
        A memento mori that is both spooky and fascinating.
        `
    },
    {
        id: 45,
        title: "St. Barbara's Church",
        location: "Kutná Hora",
        category: "Religious Sites",
        image: "img/attractions/st-barbaras-church-1.jpg",
        description: 
        `
        A magnificent Gothic cathedral dedicated to the patron saint of miners. 
        Its unique tent-like roof and flying buttresses dominate the skyline. 
        Inside, medieval frescoes depict mining life, symbolizing 
        the town's historic wealth and silver heritage.
        `
    },
    {
        id: 46,
        title: "Pilgrimage Church of St. John of Nepomuk",
        location: "Zelená hora",
        category: "Religious Sites",
        image: "img/attractions/zelena-hora-1.jpg",
        description: 
        `
        A UNESCO site and architectural masterpiece by Santini. 
        Built in a unique "Baroque Gothic" style, the church is shaped 
        like a five-pointed star. It stands on a hill, surrounded by 
        a cloister, celebrating the legend of the Czech saint.
        `
    },
    {
        id: 47,
        title: "Terezín Memorial",
        location: "Terezín",
        category: "Historic Towns & Squares",
        image: "img/attractions/terezin-memorial-1.jpg",
        description: 
        `
        A fortress town that served as a Nazi concentration camp and ghetto. 
        Today, it is a sobering memorial to the victims of the Holocaust. 
        Visitors can tour the Small Fortress, the Ghetto Museum, 
        and the cemetery, reflecting on this dark chapter of history.
        `
    },
    {
        id: 48,
        title: "Villa Tugendhat",
        location: "Brno",
        category: "Historic Towns & Squares",
        image: "img/attractions/villa-tugendhat-1.jpg",
        description: 
        `
        A UNESCO-listed masterpiece of functionalist modern architecture. 
        Designed by Mies van der Rohe in 1930, it features an open plan, 
        a famous onyx wall, and retractable glass windows. A pilgrimage 
        site for architecture lovers worldwide.
        `
    },
    {
        id: 49,
        title: "Holy Trinity Column",
        location: "Olomouc",
        category: "Religious Sites",
        image: "img/attractions/holy-trinity-column-1.jpg",
        description: 
        `
        The largest Baroque sculptural group in Central Europe, listed by UNESCO. 
        Standing 35 meters high, it contains a small chapel inside. 
        Built to celebrate the Catholic faith and the end of a plague, 
        it is a stunning monument of civic pride.
        `
    },
    {
        id: 50,
        title: "Ještěd Tower",
        location: "Liberec",
        category: "Historic Towns & Squares",
        image: "img/attractions/jested-tower-1.jpg",
        description: 
        `
        A futuristic, hyperboloid structure atop Ještěd mountain. 
        Built in the 1970s, it serves as a hotel and TV transmitter. 
        Its silhouette naturally extends the mountain's shape, offering 
        award-winning architecture and sweeping views of the region.
        `
    }
];

// Extract unique locations and categories from the data, remove duplicates, and sort alphabetically
const LOCATIONS = [...new Set(EXPLORE_DATA.map(item => item.location))].sort();
const CATEGORIES = [...new Set(EXPLORE_DATA.map(item => item.category))].sort();

// Select DOM elements for interaction and rendering
const locationFiltersEl = document.getElementById('location-filters');
const categoryFiltersEl = document.getElementById('category-filters');
const resultsListEl = document.getElementById('results-list');
const resultCountEl = document.getElementById('result-count');
const applyBtn = document.getElementById('apply-filters-btn');
const resultsFeedEl = document.querySelector('.results-feed');

// State object to track currently selected filters
let activeFilters = {
    location: [],
    category: []
};

/**
 * Dynamically generates checkbox inputs based on a data array.
 * @param {Array} dataArray - List of strings (e.g., locations or categories).
 * @param {HTMLElement} container - The DOM element where checkboxes will be injected.
 * @param {String} filterType - The key used for state management ('location' or 'category').
 */
function generateFilters(dataArray, container, filterType) {
    container.innerHTML = '';
    
    dataArray.forEach(item => {
        // Create a unique ID for the label/input pair
        const id = `${filterType}-${item.replace(/\s+/g, '-')}`;
        container.innerHTML += `
            <label for="${id}">
                <input type="checkbox" id="${id}" name="${filterType}" value="${item}" data-filter-type="${filterType}">
                ${item}
            </label>
        `;
    });
}

/**
 * Renders the filtered list of items as HTML cards.
 * @param {Array} data - The array of objects to display.
 */
function renderResults(data) {
    resultsListEl.innerHTML = '';
    
    // Display a message if no items match the criteria
    if (data.length === 0) {
        resultsListEl.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #555; padding: 50px;">No results found matching your criteria.</p>';
    }

    // Loop through data and build the HTML structure for each card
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
    
    // Update the counter showing total results
    resultCountEl.textContent = data.length;
}

/**
 * Filters the global data based on the `activeFilters` state and triggers a re-render.
 */
function applyFilters() {
    let filteredData = EXPLORE_DATA.filter(item => {
        // Check if the item matches the active filters
        // Logic: Return true if no filters are selected OR if the item exists in the selected array
        const passesLocation = activeFilters.location.length === 0 || activeFilters.location.includes(item.location);
        const passesCategory = activeFilters.category.length === 0 || activeFilters.category.includes(item.category);
        
        return passesLocation && passesCategory;
    });
    
    renderResults(filteredData);
}

/**
 * Handles changes to checkbox inputs and updates the state object.
 * @param {Event} e - The change event.
 */
function handleFilterChange(e) {
    if (e.target.type === 'checkbox') {
        const type = e.target.getAttribute('data-filter-type');
        const value = e.target.value;
        
        if (e.target.checked) {
            // Add value to the active filters array
            activeFilters[type].push(value);
        } else {
            // Remove value from the active filters array
            activeFilters[type] = activeFilters[type].filter(v => v !== value);
        }
    }
}

// Initialize application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate sidebar with filter options
    generateFilters(LOCATIONS, locationFiltersEl, 'location');
    generateFilters(CATEGORIES, categoryFiltersEl, 'category');
    
    // 2. Perform initial render with all data
    applyFilters();
    
    // 3. Set up event listeners for user interaction
    locationFiltersEl.addEventListener('change', handleFilterChange);
    categoryFiltersEl.addEventListener('change', handleFilterChange);
    
    // Note: This button triggers the visual update based on the current state
    applyBtn.addEventListener('click', applyFilters); 
});