const EXPLORE_DATA = [
        // --- PRAGUE CORE (1-12) ---
        {
        id: 1,
        title: "Charles Bridge",
        location: "Prague",
        category: "Bridges",
        image: "img/attractions/charles-bridge-1.jpg",
        built: "1357",
        bestTime: "Sunrise",
        season: "Spring / Autumn",
        description: "Commissioned by Holy Roman Emperor Charles IV to replace the flood-destroyed Judith Bridge, this historic stone \
        bridge was constructed under the guidance of architect Peter Parler beginning in 1357. As the only permanent crossing over the \
        Vltava River until 1841, it served as the vital link connecting the Old Town with the Lesser Quarter, facilitating significant \
        trade and serving as a key segment of the 'Royal Route' used in coronation processions. The structure extends 516 meters in \
        length and nearly 10 meters in width, resting on 16 massive arches clad in blocks of Bohemian sandstone. While the bridge's \
        architecture is strictly Gothic, its balustrades are decorated with a unique avenue of 30 religious sculptures in the Baroque \
        style, erected primarily between 1683 and 1714. Notably, for centuries it was known simply as the 'Stone Bridge' or \
        'Prague Bridge', only officially receiving its current name in 1870. The crossing is fortified at both ends by three \
        defensive towers, with the Old Town Bridge Tower frequently cited as one of the world's finest examples of a Gothic \
        gateway. Today, most of the original sandstone statues have been moved to the Lapidarium of the National Museum for \
        preservation and replaced by replicas, and the bridge itself has operated exclusively as a pedestrian zone since 1965.",
        gallery: ["img/CharlesBridge/1.jpg", "img/CharlesBridge/2.jpg", "img/CharlesBridge/3.jpg"]
        },
        {
        id: 2,
        title: "Prague Castle",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/attractions/prague-castle-1.jpg",
        built: "Approx. 870",
        bestTime: "Morning (9:00)",
        season: "All year round",
        description: "Founded by Prince Bořivoj of the Přemyslid dynasty, this sprawling architectural\
        complex holds the Guinness World Record as the largest ancient castle in the world,\
        covering an area of nearly 70,000 square meters. Far from being a single fortified structure, \
        it is a vast assembly of palaces, offices, churches, and courtyards that document the architectural evolution of Central Europe, \
        featuring styles ranging from Romanesque and Gothic to Renaissance and Baroque. Throughout its millennium-long history, \
        it has served as the seat of power for Kings of Bohemia, Holy Roman Emperors, and presidents of the modern republic. \
        At the heart of the complex rises the St. Vitus Cathedral, a Gothic masterpiece that took nearly 600 years \
        to complete and houses the Bohemian Crown Jewels within a chamber secured by seven locks. \
        The grounds also include the Old Royal Palace with its massive Vladislav Hall, the 10th-century Basilica of St. George, \
        and the picturesque 'Golden Lane', a row of miniature houses originally built for castle guards and later associated with \
        goldsmiths and writer Franz Kafka. During the reign of Emperor Rudolf II, the castle became a renowned center for science and \
        alchemy. Today, it remains the official office of the President of the Czech Republic and stands as the most significant cultural \
        monument in the country.",
        gallery: ["img/PragueCastle/1.jpg", "img/PragueCastle/2.jpg", "img/PragueCastle/3.jpg"]
        },
        {
        id: 3,
        title: "St. Vitus Cathedral",
        location: "Prague",
        category: "Religious Sites",
        image: "img/attractions/st-vitus-cathedral-1.jpg",
        built: "1344",
        bestTime: "Morning (Light)",
        season: "All year round",
        description: "Dominating the skyline of the Prague Castle complex, this Roman Catholic metropolitan cathedral is the \
        largest and most important temple in the country. Although the foundation stone was laid in 1344 by Emperor Charles IV \
        and his first architect Matthias of Arras, the construction was an epic saga that spanned nearly six centuries, only \
        reaching final completion in 1929. The structure serves as a prime example of high Gothic architecture, though its \
        western facade represents a later Neo-Gothic addition. For generations, it functioned as the coronation site for \
        Bohemian kings and queens and the final resting place for Holy Roman Emperors, saints, and patrons. Its interior \
        houses the culturally significant St. Wenceslas Chapel, where walls are encrusted with over 1,300 semi-precious \
        stones and Gothic murals. Directly above this chapel lies the heavily fortified Crown Chamber, accessible only by \
        a door with seven different locks, which guards the priceless Bohemian Crown Jewels. Notable artistic features \
        include the vivid Art Nouveau stained glass window designed by Alphonse Mucha and the intricate silver tomb of St. \
        John of Nepomuk. The cathedral's Great South Tower, rising 96 meters high, holds 'Sigismund', the largest bell in the \
        Czech Republic, while the southern entrance, known as the 'Golden Gate', is adorned with a rare 14th-century Venetian \
        mosaic depicting the Last Judgment.",
        gallery: ["img/StVitus/1.jpg", "img/StVitus/2.jpg", "img/StVitus/3.jpg"]
        },
        {
        id: 4,
        title: "Old Town Square",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/old-town-square-1.jpg",
        built: "12th Century",
        bestTime: "Early Morning",
        season: "December (Xmas Market)",
        description: "Serving as the vibrant heart of the city since the Middle Ages, this historic \
        plaza originated as a central marketplace located at the intersection of major European trade \
        routes. The square covers over 9,000 square meters and serves as an open-air museum of \
        architectural styles, featuring the Gothic twin spires of the Church of Our Lady before \
        Týn contrasting with the Baroque grandeur of St. Nicholas Church and the Rococo Kinský \
        Palace. Dominating the western sector is the Old Town Hall, famous for hosting the medieval \
        Astronomical Clock, or 'Orloj', which puts on a mechanical show every hour. The ground \
        itself holds historical scars; twenty-seven white crosses embedded in the pavement near \
        the Town Hall mark the execution site of Bohemian lords in 1621, a pivotal moment after \
        the Battle of White Mountain. In the center rises the massive Art Nouveau memorial dedicated \
        to Jan Hus, a religious reformer burned at the stake, unveiled in 1915. Additionally, a \
        brass strip known as the 'Prague Meridian' runs along the cobblestones, historically used \
        to determine high noon based on the shadow cast by a column that no longer exists.",
        gallery: ["img/OldTownSquare/1.jpg", "img/OldTownSquare/2.jpg", "img/OldTownSquare/3.jpg"]
        },
        {
        id: 5,
        title: "Astronomical Clock",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/astronomical-clock-1.jpg",
        built: "1410",
        bestTime: "XX:55 (Before hour)",
        season: "All year round",
        description: "Mounted on the southern wall of the Old Town Hall, this medieval scientific marvel is \
        recognized as the oldest astronomical clock in the world still in operation. While a persistent local \
        legend claims it was built by Master Hanuš—who was subsequently blinded by city councillors to ensure \
        he could never recreate such a masterpiece elsewhere—historical records confirm it was actually designed \
        by imperial clockmaker Mikuláš of Kadaň and astronomer Jan Šindel. The complex mechanism functions as a \
        vertical astrolabe, displaying not just the current time but also the position of the Sun and Moon, the \
        phase of the zodiac, and four distinct time measurements: Central European, Old Czech, Babylonian, and Sidereal \
        time. The clock face is flanked by four animated figures representing medieval anxieties: Vanity, Greed, \
        the 'Turk', and Death, depicted as a skeleton who rings a bell to initiate the hourly show. Above the main \
        dial, two small windows open to reveal the 'Walk of the Apostles', a procession of wooden statues that draws \
        crowds every hour. Below the astronomical dial sits a calendar plate added in the 19th century by Josef Mánes, \
        featuring intricate medallions symbolizing the twelve months and rural life.",
        gallery: ["img/AstroClock/1.jpg", "img/AstroClock/2.jpg", "img/AstroClock/3.jpg"]
        },
        {
        id: 6,
        title: "Wenceslas Square",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/wenceslas-square-1.jpg",
        built: "1348",
        bestTime: "Afternoon",
        season: "All year round",
        description: "Originally established as the 'Horse Market' by Emperor Charles IV during the \
        founding of the New Town, this bustling boulevard resembles a broad avenue more than a \
        traditional square. Stretching 750 meters long and covering an area of over 45,000 square \
        meters, it slopes upward toward the monumental National Museum which dominates the southern \
        skyline. Beneath the museum stands the iconic bronze equestrian statue of the country's \
        patron saint, St. Wenceslas, surrounded by four other Czech patron saints; this monument, \
        sculpted by Josef Václav Myslbek, serves as the city's most popular meeting point. While \
        the area is now a commercial hub lined with hotels, shops, and architectural gems like the \
        Art Nouveau Grand Hotel Europa, it holds profound historical significance. It has been the \
        traditional stage for mass demonstrations and national celebrations, witnessing the declaration \
        of independence in 1918, the tragic protest of student Jan Palach in 1969, and the massive \
        gatherings of the 1989 Velvet Revolution that ultimately led to the fall of the communist regime.",
        gallery: ["img/Wenceslas/1.jpg", "img/Wenceslas/2.jpg", "img/Wenceslas/3.jpg"]
        },
        {
        id: 7,
        title: "The Jewish Quarter",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/jewish-quarter-1.jpg",
        built: "13th Century",
        bestTime: "Weekdays",
        season: "Spring",
        description: "Known locally as Josefov, this historic district was originally formed in the \
        13th century when the city's Jewish community was compelled to settle within a walled ghetto. \
        It was renamed in 1850 to honor Holy Roman Emperor Joseph II, whose Edict of Toleration \
        significantly improved the legal status of Jewish citizens. Between 1893 and 1913, a massive \
        urban renewal project demolished the majority of the overcrowded medieval structures, replacing \
        them with wide boulevards and the elegant Art Nouveau apartment buildings visible today. However, \
        the most significant religious sites were preserved and now constitute the Jewish Museum in \
        Prague, often cited as the best-preserved complex of Jewish heritage in Europe. Key landmarks \
        include the Old-New Synagogue, completed around 1270, making it the oldest active synagogue on \
        the continent, and the haunting Old Jewish Cemetery, where an estimated 100,000 bodies are buried \
        in layers up to twelve deep due to lack of space. Another unique feature is the Jewish Town Hall, \
        famous for its clock tower with a dial featuring Hebrew numerals that runs counter-clockwise. \
        Tragically, the area's preservation during World War II was largely due to the Nazi plan to \
        establish a 'Museum of an Extinct Race' here, for which they gathered artifacts from destroyed \
        communities across the region.",
        gallery: ["img/Josefov/1.jpg", "img/Josefov/2.jpg", "img/Josefov/3.jpg"]
        },
        {
        id: 8,
        title: "Vyšehrad",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/attractions/vysehrad-1.jpg",
        built: "10th Century",
        bestTime: "Sunset",
        season: "Summer (Parks)",
        description: "Perched on a steep rocky promontory overlooking the Vltava River, \
        this historic fortress is steeped in Czech mythology and often cited as the legendary \
        birthplace of Prague. According to ancient lore, it was the residence of the mythical \
        Princess Libuše who prophesied the city's future glory, though archaeological evidence \
        dates its actual founding to the mid-10th century. For a brief period in the late 11th \
        century under King Vratislaus II, it superseded Prague Castle as the royal seat, only \
        to later be transformed into a strategic Baroque citadel with massive brick ramparts that \
        remain intact today. The skyline is dominated by the Basilica of St. Peter and St. Paul, a \
        neo-Gothic landmark distinguishable by its unique twin spires and elaborate Art Nouveau \
        interior frescoes. Adjacent to the church lies the prestigious Vyšehrad Cemetery, featuring \
        the 'Slavín' tomb, which serves as the national pantheon for the country's most celebrated \
        cultural figures, including composers Antonín Dvořák and Bedřich Smetana, and artist Alphonse \
        Mucha. The grounds also house the Rotunda of St. Martin, dating to the 11th century, recognized \
        as the oldest surviving rotunda in the city. Unlike the crowded city center, the area now functions \
        as a peaceful park offering panoramic views and contains the 'Devil`s Column', three broken stone \
        pillars associated with a medieval legend of a priest's wager with the devil.",
        gallery: ["img/Vysehrad/1.jpg", "img/Vysehrad/2.jpg", "img/Vysehrad/3.jpg"]
        },
        {
        id: 9,
        title: "Strahov Monastery",
        location: "Prague",
        category: "Religious Sites",
        image: "img/attractions/strahov-monastery-1.jpg",
        built: "1143",
        bestTime: "Midday",
        season: "All year round",
        description: "Established in 1143 by Jindřich Zdík and Duke Vladislav II, this expansive complex belongs \
        to the Royal Canonry of Premonstratensians and is renowned globally for its magnificent baroque libraries. \
        While the site includes the Basilica of the Assumption of Our Lady, where Wolfgang Amadeus Mozart once \
        improvised on the organ in 1787, the monastery's crown jewel is undoubtedly its literary archive containing \
        over 200,000 volumes. The collection is housed primarily in two breathtaking rooms: the 'Theological Hall', \
        completed in the 1670s with its low, stucco-decorated ceiling and collection of astronomical globes, and the \
        grander 'Philosophical Hall', built in the late 18th century to accommodate walnut shelving saved from a \
        dissolved monastery. The latter features a soaring ceiling adorned with the fresco 'Intellectual Progress \
        of Mankind' by Franz Anton Maulbertsch. Connecting these halls is a corridor known as the 'Cabinet of \
        Curiosities', which displays a bizarre assortment of historical oddities, including dried sea creatures, \
        military weapons, and the remains of an extinct dodo bird masquerading as a phoenix. The monastery has \
        survived fires, the Hussite Wars, and the communist regime, after which it was returned to the monks in \
        1990, who also revived the centuries-old tradition of brewing beer on the premises.",
        gallery: ["img/Strahov/1.jpg", "img/Strahov/2.jpg", "img/Strahov/3.jpg"]
        },
        {
        id: 10,
        title: "The Dancing House",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/dancing-house-1.jpg",
        built: "1996",
        bestTime: "Golden Hour",
        season: "All year round",
        description: "Situated on the Rašín Embankment, this striking example of deconstructivist architecture \
        stands on a site that remained a vacant gap for decades following the accidental US bombing of Prague \
        in 1945. The project was initiated by then-President Václav Havel, who lived in the adjacent apartment \
        building and envisioned a cultural center that would symbolize the country's new democratic era. \
        Designed by Croatian-Czech architect Vlado Milunić in collaboration with the renowned Frank Gehry, \
        the structure was completed in 1996 and initially sparked intense controversy for its radical clash \
        with the surrounding Baroque and Art Nouveau streetscape. The building is affectionately nicknamed \
        'Fred and Ginger' because its two distinct corner towers evoke a pair of dancers in motion; the \
        glass tower narrows at the 'waist' to represent the female figure, Ginger Rogers, leaning into \
        the solid concrete tower representing the male, Fred Astaire. Supported by 99 concrete panels of \
        varying shapes, the structure is topped by a twisted metal cupola known as 'Medusa'. While originally \
        intended for cultural use, it now houses offices, a luxury hotel, and a rooftop restaurant offering \
        panoramic views, cementing its status as an iconic symbol of modern Prague appearing on the commemorative \
        2,000 Czech koruna gold coin.",
        gallery: ["img/DancingHouse/1.jpg", "img/DancingHouse/2.jpg", "img/DancingHouse/3.jpg"]
        },
        {
        id: 11,
        title: "Petřín Tower",
        location: "Prague",
        category: "Historic Towns & Squares",
        image: "img/attractions/petrin-tower-1.jpg",
        built: "1891",
        bestTime: "Clear Day",
        season: "Spring (Blossoms)",
        description: "Rising prominently from the summit of Petřín Hill, this steel-framework observation tower was constructed \
        as the crowning feature of the General Land Centennial Exhibition in 1891. Its creation was inspired by a visit of the \
        Club of Czech Tourists to the World's Fair in Paris in 1889, where they were so captivated by the Eiffel Tower that \
        they resolved to build a similar landmark in Prague. Although it stands only 63.5 meters tall—roughly one-fifth the \
        size of its Parisian counterpart—its strategic location on a 318-meter high hill creates a clever geographical \
        alignment, placing its peak at nearly the same altitude above sea level as the original Eiffel Tower. Constructed \
        in a remarkably short period of just four months, the tower features an octagonal core tube surrounded by two \
        spiral staircases comprising 299 steps: one formerly used exclusively for ascent and the other for descent to \
        manage crowd flow. For decades, it served a dual purpose, functioning as a major television transmission tower \
        until the opening of the modern Žižkov Tower in 1992. Visitors who brave the climb to the upper observation cabin \
        re rewarded with the highest panoramic viewpoint in the city, offering visibility that extends not just over \
        the 'City of a Hundred Spires' but, on exceptionally clear days, as far as Sněžka, the highest peak in the \
        country 150 kilometers away.",
        gallery: ["img/Petrin/1.jpg", "img/Petrin/2.jpg", "img/Petrin/3.jpg"]
        },
        {
        id: 12,
        title: "Golden Lane",
        location: "Prague",
        category: "Castles & Chateaux",
        image: "img/attractions/golden-lane-1.jpg",
        built: "16th Century",
        bestTime: "Late Afternoon",
        season: "All year round",
        description: "Nestled within the northern fortifications of the Prague Castle complex, this picturesque alleyway \
        consists of diminutive, colorful cottages built directly into the arches of the castle wall. Originally constructed \
        in the late 16th century during the reign of Emperor Rudolf II, the dwellings were first intended to house the \
        twenty-four castle marksmen who guarded the fortifications. Although a persistent legend claims the street was \
        once the laboratory of court alchemists attempting to transmute base metals into gold, the name 'Golden Lane' \
        actually derives from the goldsmiths who settled there in the 17th century. By the 19th century, the area had \
        unfortunately degenerated into a slum, but it was later reclaimed and preserved as a cultural monument in the \
        1950s. The street has hosted several notable residents, most famously the writer Franz Kafka, who sought solitude \
        to write in the blue house Number 22 between 1916 and 1917, and the Nobel Prize-winning poet Jaroslav Seifert. \
        Another intriguing figure was Madame de Thebes, a fortune teller in house Number 14 who was arrested by the Gestapo \
        for predicting the fall of the Third Reich. Today, the preserved interiors serve as immersive galleries showcasing \
        medieval weaponry and the lifestyle of humble artisans, bookended by the White Tower and the grim Daliborka Tower, \
        which functioned as a notorious prison.",
        gallery: ["img/GoldenLane/1.jpg", "img/GoldenLane/2.jpg", "img/GoldenLane/3.jpg"]
        },

        // --- CASTLES & CHATEAUX (13-25) ---
        {
        id: 13,
        title: "Karlštejn Castle",
        location: "Karlštejn",
        category: "Castles & Chateaux",
        image: "img/attractions/karlstejn-castle-1.jpg",
        built: "1348",
        bestTime: "Morning",
        season: "Autumn",
        description: "Situated approximately 30 kilometers southwest of Prague overlooking the Berounka River, this majestic \
        high Gothic fortress was founded in 1348 by Holy Roman Emperor Charles IV. Unlike typical royal residences, it was \
        specifically designed as a private sanctuary and a secure treasury for safeguarding the Imperial Crown Jewels, holy \
        relics, and state archives. The castle's architecture reflects a strict spiritual hierarchy, ascending physically and \
        symbolically from the Imperial Palace and Marian Tower up to the monumental 60-meter Great Tower. Inside this highest \
        keep lies the castle's spiritual heart, the 'Chapel of the Holy Cross', a space once secured by four massive iron doors \
        with nineteen locks. This sacred chamber is world-renowned for its dazzling decoration, featuring walls encrusted with \
        semi-precious stones and a unique collection of 129 panel paintings by Master Theodoric, constituting the largest portrait \
        gallery of Gothic art in existence. Although the castle successfully withstood a seven-month siege by Hussite forces in \
        1422, its current appearance is largely the result of a purist neo-Gothic reconstruction carried out by architect Josef \
        Mocker in the late 19th century. A popular legend persists that women were completely banned from entering the castle, \
        though historical records suggest the Emperor only restricted their access to the most sacred chapels to preserve \
        spiritual purity.",
        gallery: ["img/Karlstejn/1.jpg", "img/Karlstejn/2.jpg", "img/Karlstejn/3.jpg"]
        },
        {
        id: 14,
        title: "Hluboká Castle",
        location: "Hluboká nad Vltavou",
        category: "Castles & Chateaux",
        image: "img/attractions/hluboka-castle-1.jpg",
        built: "13th Century",
        bestTime: "Sunny Day",
        season: "Summer",
        description: "Originally founded in the mid-13th century as a royal sentinel fortress by King Ottokar II of Bohemia, \
        this architectural gem underwent multiple transformations from Gothic to Renaissance and Baroque before achieving its \
        current fairy-tale appearance. The castle's defining reconstruction occurred between 1840 and 1871 under the ownership \
        of the powerful Schwarzenberg family, who held the property from 1661 until 1947. Inspired by a visit to England and the \
        coronation of Queen Victoria, Princess Eleonore von Schwarzenberg ordered the castle to be completely remodeled in the \
        Romantic Neo-Gothic style, deliberately mimicking the royal residence of Windsor Castle. This massive renovation earned \
        it the nickname the 'Czech Windsor'. The stark white complex features 11 towers, 140 lavishly decorated rooms, and a \
        glazed winter garden, all surrounded by a sprawling English-style landscape park. The interiors are renowned for their \
        intricate craftsmanship, particularly the elaborate wood carvings in the library and the vast collection of Flemish \
        tapestries, weaponry, and porcelain. Uniquely, the castle was equipped with modern amenities ahead of its time, including \
        central heating and a telegraph connection. Today, it stands as a National Cultural Monument and is widely considered one \
        of the most beautiful aristocratic residences in the country.",
        gallery: ["img/Hluboka/1.jpg", "img/Hluboka/2.jpg", "img/Hluboka/3.jpg"]
        },
        {
        id: 15,
        title: "Konopiště Chateau",
        location: "Benešov",
        category: "Castles & Chateaux",
        image: "img/attractions/konopiste-chateau-1.jpg",
        built: "13th Century",
        bestTime: "Morning",
        season: "June (Roses)",
        description: "Originally founded in the late 13th century as a Gothic fortress modeled on French designs, this historic \
        chateau underwent a dramatic transformation when it was purchased in 1887 by Archduke Franz Ferdinand d'Este. As the heir \
        to the Austro-Hungarian throne, the Archduke remodeled the structure into a luxurious residential seat, introducing \
        modern technologies rare for the time, including electric lighting, central heating, and one of the first hydraulic \
        elevators in the region. The interior is famously defined by Franz Ferdinand's obsessive passion for hunting; the corridors \
        and halls are densely lined with thousands of game trophies, creating a visually overwhelming testament to his expeditions. \
        Beyond taxidermy, the chateau houses the 'Este Armory', one of the most valuable collections of weapons and armor in Europe, \
        and a unique museum dedicated entirely to St. George, the Archduke's patron saint. The castle grounds are equally impressive, \
        featuring a sprawling English-style park and a meticulously maintained Rose Garden adorned with Italian sculptures. \
        Historically significant as the Archduke's beloved home before his assassination in Sarajevo in 1914—the event that \
        triggered World War I—the chateau was later seized by the SS during World War II to serve as a headquarters before \
        becoming a state museum.",
        gallery: ["img/Konopiste/1.jpg", "img/Konopiste/2.jpg", "img/Konopiste/3.jpg"]
        },
        {
        id: 16,
        title: "Lednice Chateau",
        location: "Lednice",
        category: "Castles & Chateaux",
        image: "img/attractions/lednice-chateau-1.jpg",
        built: "19th Century",
        bestTime: "Afternoon",
        season: "Summer",
        description: "Situated within the UNESCO-listed Lednice-Valtice Cultural Landscape, this opulent residence served for \
        nearly 700 years as the prestigious summer seat of the princely House of Liechtenstein. Although the site's history \
        traces back to a medieval gothic fortress, its current fairy-tale appearance is a masterpiece of Windsor-style English \
        Neo-Gothic architecture, resulting from a massive reconstruction commissioned by Prince Alois II between 1846 and 1858. \
        The design features a romantic facade adorned with battlements, balconies, and traceries intended to demonstrate the \
        family's ancient roots and immense wealth. The interiors are celebrated for their exquisite craftsmanship, particularly \
        the library's stunning self-supporting spiral staircase, which was intricately carved from wood without the use of metal \
        nails and is often cited as a marvel of joinery. Adjoining the eastern wing is the historic greenhouse built in 1845, a \
        pioneering structure of cast iron and glass that shelters exotic tropical flora. The chateau is enveloped by one of \
        Europe's largest parks, a 'Garden of Europe' that transitions from formal French parterres to a vast English landscape. \
        A unique folly within the grounds is the 'Minaret', a 60-meter-tall Moorish Revival tower completed in 1804, which stands \
        as the tallest minaret outside the Islamic world and offers panoramic views of the estate.",
        gallery: ["img/Lednice/1.jpg", "img/Lednice/2.jpg", "img/Lednice/3.jpg"]
        },
        {
        id: 17,
        title: "Křivoklát Castle",
        location: "Křivoklát",
        category: "Castles & Chateaux",
        image: "img/attractions/krivoklat-castle-1.jpg",
        built: "12th Century",
        bestTime: "Weekends",
        season: "Autumn",
        description: "Hidden within the dense forests of the Křivoklátsko Protected Landscape Area, this ancient royal stronghold \
        stands as one of the most significant and oldest castles in the Czech lands. While its foundations date back to the Přemyslid \
        rulers of the 12th century, its current imposing appearance is a prime example of Late Gothic architecture, resulting \
        largely from a massive reconstruction commissioned by King Vladislav II Jagiellon in the late 15th century. For generations, \
        it served as a favored hunting lodge for Bohemian kings, and historically, it was the childhood home—and later a \
        sanctuary—of the Holy Roman Emperor Charles IV. The castle complex is dominated by a massive cylindrical Great Tower \
        and features a renowned Royal Chapel, celebrated for its intricate net vaulting and surviving Gothic altar. Beyond its \
        royal prestige, the fortress later gained a grim reputation as a state prison; its most notorious inmate was the English \
        alchemist Edward Kelley, who was incarcerated here by Emperor Rudolf II after failing to produce the 'Philosopher's Stone' \
        and reportedly died while attempting to escape. In the 18th century, the property passed to the aristocratic Fürstenberg \
        family, who preserved the site and established a magnificent library that today houses over 52,000 volumes. Visitors can \
        also explore the Knight's Hall, second in size only to the Vladislav Hall in Prague, and an extensive museum dedicated to \
        medieval hunting and torture instruments.",
        gallery: ["img/Krivoklat/1.jpg", "img/Krivoklat/2.jpg", "img/Krivoklat/3.jpg"]
        },
        {
        id: 18,
        title: "Pernštejn Castle",
        location: "Nedvědice",
        category: "Castles & Chateaux",
        image: "img/attractions/pernstejn-castle-1.jpg",
        built: "13th Century",
        bestTime: "Morning",
        season: "Summer",
        description: "Perched majestically on a rocky promontory in the Bohemian-Moravian Highlands, this fortress is frequently \
        referred to as the 'Marble Castle' due to the white Nedvědice marble used for its intricate door frames and window linings. \
        Unlike many other Czech castles that underwent Romantic 19th-century renovations, Pernštejn has miraculously preserved \
        its authentic late Gothic to Renaissance appearance, making it a favorite location for international filmmakers seeking \
        a genuine medieval atmosphere. It served as the ancestral seat of the powerful Lords of Pernštejn, whose coat of arms \
        features a black bison head with a gold ring in its nose—a symbol rooted in a legend about a charcoal burner who tamed a \
        wild beast. The castle was historically renowned for its impregnability; thanks to its ingenious defensive system, which \
        includes a massive barbican and a strategic covered wooden bridge connecting to the 'Barborka' watchtower, it was never \
        conquered militarily, even successfully repelling a fierce Swedish siege in 1645. A famous local legend concerns an \
        ancient yew tree growing near the entrance gates; it is said that the tree's vitality is mystically bound to the castle's \
        fate, and should it ever die, the fortress will crumble. Visitors can also search for the mysterious unfinished inscription \
        in the entrance hall, allegedly left incomplete because the mason was turned to stone for his arrogance, or look for the \
        'White Lady', a spectral chambermaid said to haunt the corridors.",
        gallery: ["img/Pernstejn/1.jpg", "img/Pernstejn/2.jpg", "img/Pernstejn/3.jpg"]
        },
        {
        id: 19,
        title: "Bouzov Castle",
        location: "Bouzov",
        category: "Castles & Chateaux",
        image: "img/attractions/bouzov-castle-1.jpg",
        built: "14th Century",
        bestTime: "Weekend",
        season: "Summer",
        description: "Rising from the wooded hills of Central Moravia, this romantic fortress is widely recognized as one of the \
        most photogenic castles in the Czech Republic. Although its origins trace back to the early 14th century when it was \
        founded by the aristocratic Bůz of Bůzov family, and later served as a stronghold for King George of Poděbrady, its current \
        fairy-tale appearance is a relatively modern creation. Between 1895 and 1910, the castle underwent a massive Neo-Gothic \
        reconstruction under the ownership of the Teutonic Order, specifically commissioned by Grand Master Archduke Eugen of \
        Austria. Designed by the Munich architect Georg von Hauberrisser, the project aimed to transform the dilapidated medieval \
        structure into a representative summer residence that idealized the lifestyle of the German Knights. Consequently, the \
        castle features an array of romantic architectural elements including functioning drawbridges, a portcullis, bay windows, \
        and a tall watchtower known as 'Hláska'. Despite its medieval exterior, the interiors were fitted with modern conveniences \
        of the time, such as central heating and telephone lines. During World War II, the site took a darker turn when it was \
        confiscated by the Nazis and used as a base for the SS 'Death’s Head' squad. Today, thanks to its pristine condition and \
        dreamy atmosphere, it is a favorite location for filmmakers, having featured in numerous Czech and international fairy \
        tales, most notably the Italian fantasy series 'Fantaghirò'.",
        gallery: ["img/Bouzov/1.jpg", "img/Bouzov/2.jpg", "img/Bouzov/3.jpg"]
        },
        {
        id: 20,
        title: "Červená Lhota Chateau",
        location: "Červená Lhota",
        category: "Castles & Chateaux",
        image: "img/attractions/cervena-lhota-1.jpg",
        built: "14th Century",
        bestTime: "Sunny Day",
        season: "Summer (Boat)",
        description: "Situated on a rocky island in the middle of a fish pond in South Bohemia, this striking Renaissance \
        water chateau is instantly recognizable for its distinct glowing red plaster. Originally founded in the 14th century \
        as a Gothic fortress known as Nová Lhota, it underwent significant Renaissance modifications in the mid-16th century \
        under the ownership of the Káb of Rybňany family. Access to the building is provided solely by a stone bridge which \
        replaced the original wooden drawbridge in 1622. The chateau's current name, which translates to 'Red Lhota', was \
        adopted in the 17th century and is famously linked to a macabre local legend. Folklore claims that a former lady of \
        the house, having lost her faith or being possessed by the devil, was carried out of a window by a demon; her body \
        supposedly left a terrifying bloodstain on the white facade that could not be washed away, forcing the owners to \
        paint the entire castle red to conceal the mark. The interiors are authentically furnished to reflect the lifestyle \
        of the last noble owners, the Princes of Schönburg-Hartenstein, preserving the atmosphere of the early 20th century. \
        Due to its picturesque reflection in the water and romantic setting, it has served as the backdrop for numerous classic \
        Czech fairy tales, most notably 'Zlatovláska' (Goldilocks).",
        gallery: ["img/CervenaLhota/1.jpg", "img/CervenaLhota/2.jpg", "img/CervenaLhota/3.jpg"]
        },
        {
        id: 21,
        title: "Loket Castle",
        location: "Loket",
        category: "Castles & Chateaux",
        image: "img/attractions/loket-castle-1.jpg",
        built: "12th Century",
        bestTime: "Afternoon",
        season: "Summer",
        description: "Rising dramatically from a granite outcrop surrounded on three sides by a sharp bend of the Ohře River, \
        this massive Gothic-Romanesque fortress derives its name from the Czech word for 'elbow', reflecting the river's \
        distinct meandering shape. Historically renowned as the 'Key to the Bohemian Kingdom' due to its strategic impregnability, \
        the castle is perhaps most famous for the childhood imprisonment of the future Holy Roman Emperor Charles IV. In 1319, \
        at just three years old, he was locked in the castle's cellar for two months by his own father, King John of Luxembourg, \
        during a nobility uprising; remarkably, Charles harbored no ill will and later designated Loket as an inalienable royal \
        residence. The complex houses the smallest rotunda in the Czech Republic and a grimly realistic exhibition of medieval \
        torture instruments in its dungeons, complete with a moving statue of the mythical dragon 'Šarkan'. Literary history is \
        also deeply rooted here; the German poet Johann Wolfgang von Goethe visited the town frequently, famously celebrating his \
        74th birthday on the terrace. Additionally, the castle museum displays a replica of the famous 'Loket Meteorite'—originally \
        weighing over 100 kilograms and known as the 'Bewitched Burgrave'—which fell into the courtyard in the 15th century and was \
        long believed to be a petrified official.",
        gallery: ["img/Loket/1.jpg", "img/Loket/2.jpg", "img/Loket/3.jpg"]
        },
        {
        id: 22,
        title: "Valtice Chateau",
        location: "Valtice",
        category: "Castles & Chateaux",
        image: "img/attractions/valtice-chateau-1.jpg",
        built: "18th Century",
        bestTime: "Evening",
        season: "Autumn (Wine)",
        description: "Forming the southern anchor of the UNESCO-listed Lednice-Valtice Cultural Landscape, this monumental \
        residence served for centuries as the principal seat of the ruling Princes of Liechtenstein. While its origins lie \
        in a 12th-century medieval castle, its current grandiose appearance is a masterpiece of High Baroque architecture, \
        the result of a radical reconstruction in the 17th and 18th centuries by celebrated architects such as Johann Bernhard \
        Fischer von Erlach and Domenico Martinelli. The complex is designed to impress, featuring a massive three-story facade, \
        a Courtyard of Honor, and lavish interiors like the Mirror Hall and the Castle Chapel, which is renowned for its \
        exceptional acoustics and ceiling frescoes. Unlike its summer counterpart at Lednice, Valtice functioned as the \
        administrative center of the family estates until its confiscation in 1945. Today, the chateau is inextricably linked \
        with the region's viticultural tradition; its vast underground labyrinth of medieval cellars, dating back to the \
        original fortress, now houses the 'Wine Salon of the Czech Republic'. This permanent tasting exhibition showcases \
        the top 100 wines of the country, cementing the chateau's reputation as the 'Capital of Wine' in the heart of Moravia.",
        gallery: ["img/Valtice/1.jpg", "img/Valtice/2.jpg", "img/Valtice/3.jpg"]
        },
        {
        id: 23,
        title: "Kroměříž Palace",
        location: "Kroměříž",
        category: "Castles & Chateaux",
        image: "img/attractions/kromeriz-palace-1.jpg",
        built: "1497",
        bestTime: "Morning",
        season: "Summer (Gardens)",
        description: "Recognized as a UNESCO World Heritage site since 1998, this magnificent early Baroque complex served \
        for centuries as the summer residence of the Archbishops of Olomouc. Although the original Renaissance structure was \
        established in 1497, the current palace is the result of a massive reconstruction commissioned by Bishop Karel II \
        von Liechtenstein-Kastelkorn in the late 17th century after the city was devastated by Swedish troops during the Thirty \
        Years' War. The site is celebrated not just for the residence itself but for its supreme examples of garden architecture: \
        the naturalistic English-style 'Castle Garden' and the geometrically precise 'Flower Garden', often referred to as the \
        'Versailles of Moravia'. Inside, the palace houses the 'Assembly Hall', a breathtaking Rococo space that became \
        historically significant when it hosted the Constituent Imperial Diet of Austrian nations in 1848. The residence also \
        boasts a world-famous Picture Gallery, considered the second most valuable art collection in the country after the \
        National Gallery; its crown jewel is Titian's late masterpiece, 'The Flaying of Marsyas'. The palace's opulent interiors \
        are so authentic to the era that director Miloš Forman chose them to stand in for the Vienna Imperial Palace in his \
        Oscar-winning film 'Amadeus'.",
        gallery: ["img/Kromeriz/1.jpg", "img/Kromeriz/2.jpg", "img/Kromeriz/3.jpg"]
        },
        {
        id: 24,
        title: "Trosky Castle",
        location: "Bohemian Paradise",
        category: "Castles & Chateaux",
        image: "img/attractions/trosky-castle-1.jpg",
        built: "14th Century",
        bestTime: "Sunset",
        season: "Summer",
        description: "Dominating the skyline of the Bohemian Paradise Protected Landscape Area, these iconic ruins serve \
        as the unofficial symbol of the entire region. The castle was founded in the late 14th century by Čeněk of \
        Vartenberk, who ingeniously utilized two massive basalt volcanic plugs to anchor the defensive structures, \
        making the fortress virtually impregnable. This unique geological formation dictated the castle's distinct \
        twin-towered silhouette, which gives the site its name; the lower, squatter eastern tower is known as 'Baba' \
        (The Old Woman), while the taller, more slender western peak is called 'Panna' (The Virgin). Although it successfully \
        withstood several sieges during the Hussite Wars, the stronghold was eventually burned down during the Thirty \
        Years' War and abandoned, gradually crumbling into the picturesque state seen today. By the 19th century, the \
        site became a pilgrimage destination for Romantic poets and painters who were captivated by its dramatic, jagged \
        profile. Local legends persist about an unexplored labyrinth of underground tunnels and cellars beneath the ruins \
        that allegedly lead to distant sandstone caves, supposedly hiding treasures looted by robber knights who once \
        occupied the fortress. Today, the towers are accessible via wooden staircases and offer some of the most spectacular \
        panoramic views in the country, extending as far as the Krkonoše Mountains and Prague.",
        gallery: ["img/Trosky/1.jpg", "img/Trosky/2.jpg", "img/Trosky/3.jpg"]
        },
        {
        id: 25,
        title: "Litomyšl Castle",
        location: "Litomyšl",
        category: "Castles & Chateaux",
        image: "img/attractions/litomysl-castle-1.jpg",
        built: "1568",
        bestTime: "Midday",
        season: "June",
        description: "Inscribed on the UNESCO World Heritage list since 1999, this architectural masterpiece is widely \
        regarded as one of the finest examples of the Renaissance arcade castle north of the Alps. Commissioned by the \
        Supreme Chancellor of the Bohemian Kingdom, Vratislav of Pernštejn, the residence was constructed between 1568 \
        and 1581 as a lavish gift for his Spanish wife, Maria Manrique de Lara. The design creates an illusion of Italian \
        sun-drenched architecture transplanted into the Czech lands, primarily defined by its spectacular sgraffito \
        facades. The exterior walls are covered with over 8,000 distinct 'envelopes' scratched into the plaster; remarkably, \
        legend holds that no two motifs are exactly alike. The interiors are equally significant, housing a rare 18th-century \
        castle theater, which is one of only five in the world to have preserved its original stage machinery and lighting \
        sets intact. The complex holds a special place in musical history as the birthplace of the renowned national composer \
        Bedřich Smetana, who was born in the castle brewery in 1824. To honor his legacy, the castle courtyards annually \
        host the prestigious 'Smetana’s Litomyšl' international operatic festival, attracting classical music enthusiasts \
        from around the globe.",
        gallery: ["img/Litomysl/1.jpg", "img/Litomysl/2.jpg", "img/Litomysl/3.jpg"]
        },
        {
        id: 26,
        title: "Český Krumlov",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/cesky-krumlov-1.jpg",
        built: "13th Century",
        bestTime: "Evening",
        season: "Spring/Autumn",
        description: "Encircled by a tight double meander of the Vltava River, this pristinely preserved medieval town \
        is a UNESCO World Heritage site often described as a living museum. Its skyline is dominated by a massive castle \
        complex, the second largest in the Czech Republic after Prague Castle, which stands on a rock promontory overlooking \
        the red-tiled roofs of the historic center. The town's golden age occurred between the 14th and 16th centuries \
        under the rule of the powerful Lords of Rožmberk, whose heraldic symbol, the five-petalled red rose, still adorns \
        many facades today. Architecture here is a harmonious blend of Gothic, Renaissance, and Baroque styles that has \
        remained virtually unchanged since the 19th century. A unique highlight within the castle grounds is the Castle \
        Baroque Theatre, completed in 1766; it is one of only two such theaters in the world to preserve its original stage \
        machinery, scenery, and costumes intact. Another architectural marvel is the multi-storied 'Cloak Bridge', an arched \
        viaduct connecting the upper castle courtyards. In the castle gardens, visitors can find the controversial \
        'Revolving Auditorium', an open-air theater with a rotating seating area used for summer performances. Historically, \
        the town was also the seat of the Eggenberg and Schwarzenberg families, who modernized the estate before it became \
        state property in 1947.",
        gallery: ["img/Krumlov/1.jpg", "img/Krumlov/2.jpg", "img/Krumlov/3.jpg"]
        },
        {
        id: 27,
        title: "Kutná Hora",
        location: "Central Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/kutna-hora-1.jpg",
        built: "12th Century",
        bestTime: "Morning",
        season: "All year round",
        description: "Once rivaling Prague as the economic and political powerhouse of the Bohemian Kingdom, this historic \
        city was built on the immense wealth generated by its legendary silver mines. Inscribed on the UNESCO World Heritage \
        list in 1995, its skyline is dominated by the magnificent Church of St. Barbara, a unique late Gothic cathedral \
        dedicated to the patron saint of miners. Construction of this architectural jewel began in 1388 and features a \
        distinct three-tented roof and intricate flying buttresses that symbolize the city's spiritual devotion and secular \
        wealth. Adjacent to the cathedral stretches the imposing Jesuit College, a 17th-century early Baroque structure \
        originally designed to resemble the letter 'F' in honor of Emperor Ferdinand II, though only the 'E' shape was completed. \
        The city was also home to the 'Italian Court', the former Royal Mint where the famous Prague Groschen was struck, \
        making it the financial heart of Central Europe for centuries. Just outside the historic center lies the district of \
        Sedlec, famous worldwide for its macabre Ossuary, often called the 'Bone Church'. This small chapel is decorated with \
        the artistically arranged bones of an estimated 40,000 to 70,000 skeletons, including a massive chandelier containing \
        every bone in the human body, created by woodcarver František Rint in 1870.",
        gallery: ["img/KutnaHora/1.jpg", "img/KutnaHora/2.jpg", "img/KutnaHora/3.jpg"]
        },
        {
        id: 28,
        title: "Karlovy Vary",
        location: "West Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/karlovy-vary-1.jpg",
        built: "1370",
        bestTime: "Morning",
        season: "July (Film Fest)",
        description: "Nestled in a forested valley at the confluence of the Ohře and Teplá rivers, this world-renowned spa \
        town is the largest and most famous concentration of curative thermal springs in the Czech Republic. According to a \
        popular legend, the site was discovered in the 14th century by Holy Roman Emperor Charles IV when his hunting dog \
        fell into a scalding pool while chasing a deer. Although founded in 1370, its current architectural appearance is a \
        stunning example of 19th-century Historicism and Art Nouveau, featuring elegant promenades and five major colonnades \
        designed to allow patients to drink the mineral waters in any weather. The most prominent natural feature is the \
        'Vřídlo' (Hot Spring), a powerful geyser that shoots 72-degree Celsius water up to a height of 12 meters inside a \
        glass-encased pavilion. For centuries, the town served as a premier social hub for European aristocracy and cultural \
        elites, hosting illustrious figures such as Goethe, Beethoven, Chopin, and Peter the Great. Beyond balneology, the \
        city is celebrated for its traditional industries: the production of luxury Moser crystal glass, thin spa wafers, \
        and the herbal liqueur Becherovka, often jokingly referred to as the town's 'thirteenth spring'. In 2021, it was \
        inscribed on the UNESCO World Heritage list as one of the 'Great Spa Towns of Europe', and every July it transforms \
        into a cinematic hub hosting the A-list Karlovy Vary International Film Festival.",
        gallery: ["img/KarlovyVary/1.jpg", "img/KarlovyVary/2.jpg", "img/KarlovyVary/3.jpg"]
        },
        {
        id: 29,
        title: "Telč",
        location: "Vysočina",
        category: "Historic Towns & Squares",
        image: "img/attractions/telc-1.jpg",
        built: "13th Century",
        bestTime: "Afternoon",
        season: "Summer",
        description: "Inscribed on the UNESCO World Heritage list since 1992, this picturesque town is celebrated as \
        one of the supreme examples of the Italian Renaissance north of the Alps. Its defining feature is the elongated \
        Zachariáš of Hradec Square, which resembles a painted movie set due to its unbroken line of pastel-colored \
        burgher houses connected by continuous arched arcades. The town's uniform and harmonious appearance dates back to \
        the 16th century, when the enlightened nobleman Zachariáš of Hradec summoned Italian master builders to reconstruct \
        the city following a devastating fire in 1530. Each house possesses a unique high gable and intricate facade, often \
        decorated with sgraffito, showcasing the wealth of the original owners who competed to construct the most beautiful \
        front. At the head of the square stands the monumental Renaissance chateau, famous for its 'Golden Hall' featuring a \
        gilded coffered ceiling of exceptional craftsmanship and African hunting trophies. Uniquely, the historic core is \
        surrounded by a defensive system of three large fish ponds—Štěpnický, Ulický, and Staroměstský—which reflect the \
        skyline and have earned the town the flattering nickname the 'Moravian Venice'.",
        gallery: ["img/Telc/1.jpg", "img/Telc/2.jpg", "img/Telc/3.jpg"]
        },
        {
        id: 30,
        title: "Olomouc",
        location: "Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/olomouc-1.jpg",
        built: "10th Century",
        bestTime: "Morning",
        season: "Spring",
        description: "Historically serving as the capital of Moravia, this vibrant university city boasts the \
        second-largest urban heritage preservation zone in the Czech Republic after Prague. The Upper Square is \
        dominated by the majestic 'Holy Trinity Column', a UNESCO World Heritage site erected between 1716 and 1754. \
        Standing 35 meters tall, it is the largest group of Baroque statues in Central Europe and was so significant \
        that Empress Maria Theresa attended its consecration. Adjacent to it stands the Town Hall, famous for its \
        unique Astronomical Clock; unlike its medieval Prague counterpart, this mechanism was controversially remodeled \
        in the 1950s in the style of Socialist Realism, featuring mosaics of workers and scientists instead of saints. \
        The city is also renowned for its collection of six elaborate Baroque fountains depicting Roman mythology—such \
        as Hercules and Caesar—reflecting a local legend that the city was founded by Julius Caesar himself. Home to \
        Palacký University, the second oldest university in the country founded in 1573, the city maintains a youthful \
        atmosphere. It is also the birthplace of the distinctive 'Olomoucké tvarůžky', a pungent ripened cheese that \
        holds a protected geographical indication status in the European Union.",
        gallery: ["img/Olomouc/1.jpg", "img/Olomouc/2.jpg", "img/Olomouc/3.jpg"]
        },
        {
        id: 31,
        title: "Brno",
        location: "South Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/brno-1.jpg",
        built: "11th Century",
        bestTime: "Evening",
        season: "All year round",
        description: "Serving as the vibrant capital of Moravia and the second-largest city in the country, this \
        metropolis offers a unique juxtaposition of medieval history and sharp functionalist architecture. The \
        cityscape is dominated by two commanding hills: one topped by the Gothic Cathedral of St. Peter and Paul, \
        known locally as 'Petrov', and the other by the imposing Špilberk Castle. Originally a royal residence, \
        Špilberk later transformed into the Austro-Hungarian Empire’s harshest prison, notoriously dubbed the \
        'Dungeon of Nations' for holding political revolutionaries from across Europe. A distinct local tradition \
        involves the cathedral bells ringing noon at 11:00 AM, a practice commemorating the successful defense \
        against the Swedish siege in 1645, when the invading general promised to retreat if the city didn't fall \
        before midday. Beyond its medieval core, the city is globally recognized as a cradle of modernism, boasting \
        the UNESCO-listed Villa Tugendhat designed by Ludwig Mies van der Rohe, a masterpiece that defined functionalist \
        living. The Old Town Hall guards two legendary, quirky symbols: the 'Brno Dragon', which is actually a \
        taxidermied crocodile suspended from the ceiling, and a wooden wagon wheel that was allegedly rolled by hand \
        from Lednice to Brno in a single day as the result of a tavern bet.",
        gallery: ["img/Brno/1.jpg", "img/Brno/2.jpg", "img/Brno/3.jpg"]
        },
        {
        id: 32,
        title: "Holašovice",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/holasovice-1.jpg",
        built: "13th Century",
        bestTime: "Midday",
        season: "July",
        description: "Inscribed on the UNESCO World Heritage list in 1998, this remarkably preserved village is \
        celebrated as the world's premier example of the architectural style known as 'South Bohemian Folk Baroque'. \
        While the settlement's ground plan retains its original medieval layout from the 13th century, its current \
        appearance is defined by 23 magnificent brick farmsteads built primarily in the mid-19th century. These \
        protected heritage sites are arranged around a spacious rectangular green featuring a fish pond and the \
        Chapel of St. John of Nepomuk. The facades of the farmhouses are famous for their intricate stucco decorations, \
        voluted gables, and vibrant pastel colors, representing the prosperity of the local peasantry. \
        The village history is marked by a tragedy in the 16th century when the bubonic plague wiped out the \
        entire population except for two survivors, leading to a subsequent repopulation by German settlers. \
        Unlike an open-air museum, this is a living community with permanent residents who maintain local traditions, \
        most notably during the annual 'Rural Festivities' held in July. Just outside the historic center, visitors \
        can find a curious modern attraction known as the 'Holašovice Stonehenge', a megalithic circle of granite \
        stones constructed in 2008 that offers panoramic views of the countryside.",
        gallery: ["img/Holasovice/1.jpg", "img/Holasovice/2.jpg", "img/Holasovice/3.jpg"]
        },
        {
        id: 33,
        title: "Pilsen (Plzeň)",
        location: "West Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/pilsen-1.jpg",
        built: "1295",
        bestTime: "Afternoon",
        season: "Year-round",
        description: "Located at the strategic confluence of four rivers, this West Bohemian metropolis is \
        globally synonymous with the golden lager beer named after it. Founded in 1295 by King Wenceslaus II, \
        the city revolutionized the brewing world in 1842 when the Bavarian brewer Josef Groll created the first \
        batch of pale bottom-fermented lager at the local Burghers' Brewery. This invention gave birth to the \
        'pilsner' style, which today inspires over two-thirds of all beers produced worldwide. The city's historic \
        core centers on the vast Republic Square, dominated by the Gothic Cathedral of St. Bartholomew, whose \
        102-meter spire is the tallest church tower in the Czech Republic. A short distance away stands the Great \
        Synagogue, a Moorish-Romanesque masterpiece completed in 1892, ranking as the second-largest synagogue \
        in Europe and the third-largest in the world. Beneath the cobblestones lies a labyrinthine network of \
        medieval underground tunnels stretching nearly 20 kilometers, historically used for defense and food storage. \
        Beyond its culinary fame, the city was a powerhouse of heavy industry as the home of the Škoda Works. Uniquely \
        in Czech history, it was liberated from Nazi occupation by the US Army led by General George S. Patton in 1945, \
        a distinct heritage celebrated annually during the vibrant 'Liberation Festival'.",
        gallery: ["img/Pilsen/1.jpg", "img/Pilsen/2.jpg", "img/Pilsen/3.jpg"]
        },
        {
        id: 34,
        title: "Mikulov",
        location: "South Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/mikulov-1.jpg",
        built: "12th Century",
        bestTime: "Sunset",
        season: "Autumn (Wine)",
        description: "Nestled in the stunning limestone landscape of the Pálava Protected Landscape Area near the \
        Austrian border, this picturesque town serves as the unofficial capital of the Moravian wine region. Its \
        skyline is dominated by the imposing Baroque Mikulov Castle, which rises dramatically from a rocky cliff. \
        Originally a medieval fortress, it later became the prestigious seat of the powerful Dietrichstein princes, \
        who ruled the estate for centuries. The castle was famously the site of peace treaty negotiations, including \
        those after the Battle of Austerlitz, but was tragically burned down by retreating German troops in 1945 before \
        being meticulously reconstructed in the 1950s. Inside, the castle cellar houses a remarkable curiosity: the \
        'Giant Barrel' from 1643, a massive wine cask with a capacity of 1,014 hectoliters, symbolizing the town's \
        viticultural wealth. Historically, the town was also the cultural and spiritual center of the Moravian Jewish \
        community; for centuries, it served as the seat of the regional Chief Rabbi, leaving behind a significant \
        heritage preserved in the extensive Jewish Quarter and cemetery. Opposite the castle stands 'Svatý kopeček' \
        (Holy Hill), a nature reserve and pilgrimage site topped by the Chapel of St. Sebastian, offering a photogenic \
        panorama that is often compared to landscapes in Tuscany.",
        gallery: ["img/Mikulov/1.jpg", "img/Mikulov/2.jpg", "img/Mikulov/3.jpg"]
        },
        {
        id: 35,
        title: "Třeboň",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/trebon-1.jpg",
        built: "12th Century",
        bestTime: "Afternoon",
        season: "Summer (Cycling)",
        description: "Situated in the heart of the South Bohemian basin, a designated UNESCO Biosphere Reserve, this \
        picturesque town is celebrated as the undisputed capital of the Czech fish-farming tradition. Its surrounding \
        landscape is a marvel of medieval hydraulic engineering, having been transformed in the 15th and 16th centuries \
        by the noble House of Rožmberk and their visionary pond builders, Štěpánek Netolický and Jakub Krčín. They \
        created an immense network of artificial lakes and canals, including the 'Rožmberk' pond, which is the largest \
        in the country and effectively functions as a dam controlling the Lužnice River. The historic center is enclosed \
        by preserved fortifications and centered around a Renaissance square lined with burgher houses and the vast \
        Třeboň Chateau, once the residence of the eccentric Petr Vok, the last ruler of the Rožmberk dynasty. A short \
        distance from the town center lies the neo-Gothic 'Schwarzenberg Tomb', a monumental double-decker crypt located \
        in an English park where 26 members of the princely family rest. Beyond its architecture, the town is renowned \
        for its curative peat spas, the historic Regent Brewery founded in 1379, and the production of 'Třeboň Carp', a \
        geographically protected delicacy that serves as the traditional staple of the Czech Christmas dinner.",
        gallery: ["img/Trebon/1.jpg", "img/Trebon/2.jpg", "img/Trebon/3.jpg"]
        },
        {
        id: 36,
        title: "Znojmo",
        location: "South Moravia",
        category: "Historic Towns & Squares",
        image: "img/attractions/znojmo-1.jpg",
        built: "11th Century",
        bestTime: "Evening",
        season: "September",
        description: "Perched high on a rocky promontory overlooking the deep valley of the Dyje River, this historic \
        royal town serves as the gateway to the Podyjí National Park and stands as one of the oldest urban centers in \
        Moravia. Its skyline is dominated by the majestic Gothic Church of St. Nicholas and the distinctively slender \
        Town Hall Tower, which offers panoramic views of the Austrian borderlands. However, the town's most historically \
        significant monument is the 11th-century Rotunda of St. Catherine, a Romanesque jewel hidden within the castle \
        complex that features unique frescoes depicting the genealogy of the legendary Přemyslid dynasty. Beneath the \
        cobblestone streets lies a secret world known as the 'Znojmo Underground', a vast labyrinth of tunnels and cellars \
        stretching over 27 kilometers on four different levels. Originally digged for storing agricultural produce and \
        wine, these catacombs later served as a sophisticated defensive system complete with traps for invaders. Culturally, \
        the city is renowned as the capital of the Znojmo Wine Sub-region, celebrated annually during the massive \
        'Historical Vintage Festival' which reenacts the medieval visit of King John of Bohemia. Additionally, the town \
        holds a peculiar culinary fame for the cultivation of 'Znojmo gherkins', a local variety of spicy pickled cucumbers \
        that enjoy protected geographical status in the European Union.",
        gallery: ["img/Znojmo/1.jpg", "img/Znojmo/2.jpg", "img/Znojmo/3.jpg"]
        },
        {
        id: 37,
        title: "České Budějovice",
        location: "South Bohemia",
        category: "Historic Towns & Squares",
        image: "img/attractions/ceske-budejovice-1.jpg",
        built: "1265",
        bestTime: "Midday",
        season: "Summer",
        description: "Founded in 1265 by King Ottokar II of Bohemia, this South Bohemian metropolis was established as a \
        royal stronghold to counter the influence of the powerful Vítkovci noble family. Situated at the confluence of the \
        Vltava and Malše rivers, the city is geometrically defined by the colossal Přemysl Otakar II Square, which spans \
        exactly one hectare and is renowned as one of the largest distinctively square-shaped plazas in Europe. The square \
        is lined with 48 preserved Baroque and Renaissance burgher houses featuring continuous arcades and is anchored by \
        the majestic Baroque 'Samson Fountain', the largest of its kind in the country. A few steps away lies the \
        'Wandering Stone' embedded in the pavement; local legend warns that anyone who steps on it after 10 PM will lose \
        their sense of direction and fail to return home. The skyline is dominated by the 72-meter-tall 'Black Tower', a \
        16th-century belfry that historically served as a fire watchtower. Globally, the city is best known for its brewing \
        tradition dating back to the 13th century and is the home of the Budweiser Budvar brewery, which has been involved \
        in a famous century-long trademark dispute with American giant Anheuser-Busch over the name 'Budweiser'. Additionally, \
        the city holds a unique place in transport history as the northern terminus of the first horse-drawn railway on the \
        European continent, connecting to Linz in 1832.",
        gallery: ["img/Budweis/1.jpg", "img/Budweis/2.jpg", "img/Budweis/3.jpg"]
        },
        {
        id: 38,
        title: "Bohemian Switzerland",
        location: "North Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/bohemian-switzerland-1.jpg",
        built: "Nature",
        bestTime: "Morning",
        season: "Spring/Autumn",
        description: "Established as a national park in 2000, this breathtaking region in North Bohemia forms the Czech part \
        of the Elbe Sandstone Mountains, seamlessly continuing across the border into Germany’s Saxon Switzerland. The area \
        is defined by its dramatic 'rock cities'—massive sandstone formations sculpted by millions of years of erosion into \
        towers, gates, and deep ravines. The park's romantic name was coined in the 18th century by Swiss artists Adrian Zingg \
        and Anton Graff, who, while working at the Dresden Academy, felt the rugged landscape poignantly resembled their homeland. \
        The undisputed symbol of the park is the 'Pravčická brána' (Pravčice Gate), which stands as the largest natural sandstone \
        arch in Europe, spanning 26.5 meters and reaching a height of 16 meters; its fairytale appearance famously featured in the \
        film 'The Chronicles of Narnia'. Deep within the forests lies another major attraction: the Edmund and Wild Gorges of the \
        Kamenice River, where visitors navigate narrow canyons on punt boats guided by ferrymen using long poles. Due to a \
        phenomenon known as 'climatic inversion', cold air trapped in these deep ravines allows mountain species like violets \
        to thrive at unusually low altitudes, creating a unique ecosystem distinct from the surrounding landscape.",
        gallery: ["img/BohemianSwitzerland/1.jpg", "img/BohemianSwitzerland/2.jpg", "img/BohemianSwitzerland/3.jpg"]
        },
        {
        id: 39,
        title: "Moravian Karst",
        location: "Moravia",
        category: "Natural Landmarks",
        image: "img/attractions/moravian-karst-1.jpg",
        built: "Nature",
        bestTime: "Morning",
        season: "Summer",
        description: "Situated just north of Brno, this Protected Landscape Area represents the most significant and extensively \
        developed karst region in Central Europe. Spanning roughly 92 square kilometers of Devonian limestone, the terrain is \
        honeycombed with more than 1,100 caves, though only five are currently accessible to the public. The most renowned \
        system is the 'Punkva Caves', explored extensively by the famous archaeologist Karel Absolon, which offers visitors \
        a unique opportunity to navigate the subterranean Punkva River on electric boats through flooded cathedrals of \
        stalactites. The tour culminates at the bottom of the 'Macocha Abyss', a breathtaking gorge 138 meters deep formed by \
        the collapse of a massive cave ceiling. Its name, translating to 'Stepmother', is derived from a chilling 17th-century \
        local legend about a woman who threw her stepson into the pit to secure an inheritance for her own child, only to throw \
        herself in afterwards out of guilt. Another key site is the 'Kateřinská Cave', famous for its 'Main Dome', the largest \
        underground space in the Czech Republic open to the public, which is frequently used for music concerts due to its \
        exceptional acoustics. The surface landscape is equally dramatic, defined by deep canyons like Pustý žleb and distinct \
        sinkholes, creating a specific microclimate where alpine species thrive at unusually low altitudes.",
        gallery: ["img/Karst/1.jpg", "img/Karst/2.jpg", "img/Karst/3.jpg"]
        },
        {
        id: 40,
        title: "Adršpach-Teplice Rocks",
        location: "North East Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/adrspach-rocks-1.jpg",
        built: "Nature",
        bestTime: "Weekdays",
        season: "Autumn",
        description: "Located in the Broumov Highlands of northeastern Bohemia, this National Nature Reserve constitutes the \
        largest coherent sandstone rock city in Central Europe. Sculpted from Cretaceous sea sediments by millions of years of \
        erosion, the landscape is a labyrinth of towering sandstone pinnacles, deep canyons, and narrow gorges. The complex is \
        divided into two distinct sections separated by the 'Wolf Gorge': the Adršpach Rocks, famous for their isolated, \
        majestic towers reaching heights of nearly 100 meters, and the Teplice Rocks, which offer a wilder, more continuous \
        wall of rugged cliffs. Visitors typically enter the main circuit through the iconic Gothic Gate, constructed in 1839 \
        by the local lord Ludvík Karel Nádherný to promote early tourism. Among the thousands of formations, the most renowned \
        have acquired whimsical names based on their shapes, such as the 'Sugar Loaf', which defies gravity with its narrow base, \
        and 'The Lovers', the tallest pair of towers in the park. Historically, this inaccessible terrain served as a vital \
        refuge for local villagers during the Hussite Wars and the Thirty Years' War. Deep within the rock city lies the enchanting \
        Adršpach Lake, a flooded sandpit with crystal-clear water, and a hidden upper lake where visitors can take boat rides \
        through narrow crevices while ferrymen recount local legends.",
        gallery: ["img/Adrspach/1.jpg", "img/Adrspach/2.jpg", "img/Adrspach/3.jpg"]
        },
        {
        id: 41,
        title: "Krkonoše National Park",
        location: "North Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/krkonose-1.jpg",
        built: "Nature",
        bestTime: "Day",
        season: "Winter/Summer",
        description: "Established in 1963 as the country's oldest national park, this majestic mountain range forms a natural \
        border with Poland and stands as the highest section of the Sudetes system. The park's unique ecosystem is a relic of \
        the last Ice Age, often described by scientists as an 'arctic island' in the middle of Europe due to its harsh climate,\
        glacial corries, and rare alpine tundra vegetation found nowhere else in the region. The landscape is dominated by Mount Sněžka, \
        which rises to 1,603 meters, making it the highest peak in the Czech Republic; its summit offers sweeping views and is \
        accessible via a modern cable car or challenging hiking trails. Geographically significant, the range serves as the \
        headwaters of the Elbe River, one of Europe's major waterways, which originates here as a humble spring in the \
        'Elbe Meadow' adorned with the coats of arms of the cities it flows through. The area is also a UNESCO Biosphere \
        Reserve, protecting endangered species like the bluethroat and the endemic Bohemian gentian. Beyond its natural \
        wonders, the mountains are steeped in folklore centered on the mythical giant 'Krakonoš' (or Rübezahl), \
        the moody guardian of the range who is said to protect the local nature and punish the greedy with sudden storms.",
        gallery: ["img/Krkonose/1.jpg", "img/Krkonose/2.jpg", "img/Krkonose/3.jpg"]
        },
        {
        id: 42,
        title: "Šumava National Park",
        location: "South Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/sumava-1.jpg",
        built: "Nature",
        bestTime: "Day",
        season: "Summer",
        description: "Known as the 'Green Roof of Europe' due to its extensive, unbroken forest cover, this vast \
        protected area is the largest national park in the Czech Republic. Together with the adjacent Bavarian Forest \
        National Park in Germany, it forms the largest continuous woodland in Central Europe, earning it the status \
        of a UNESCO Biosphere Reserve. The landscape is a glaciated relic of the Ice Age, defined by deep mysterious \
        peat bogs, meandering streams, and crystal-clear glacial lakes, the largest and deepest of which is the \
        'Black Lake' hidden beneath a 300-meter high cliff. It is famously the birthplace of the country's national river, \
        the Vltava, which rises here from humble springs in the shadow of Black Mountain. For decades during the Cold War, \
        much of the park was a strictly restricted military zone along the Iron Curtain; this isolation inadvertently \
        preserved its primal nature, allowing rare ecosystems like the 'Boubín Primeval Forest' to survive untouched by \
        human logging. Today, the park serves as a sanctuary for endangered wildlife, including the elusive Eurasian \
        lynx and the Western capercaillie. Visitors can explore the unique 'Jezerní slať' peat bog via wooden walkways \
        or hike to the Poledník lookout tower, a former military electronic surveillance facility that now offers \
        panoramic views over the endless green horizon.",
        gallery: ["img/Sumava/1.jpg", "img/Sumava/2.jpg", "img/Sumava/3.jpg"]
        },
        {
        id: 43,
        title: "Bohemian Paradise",
        location: "North Bohemia",
        category: "Natural Landmarks",
        image: "img/attractions/bohemian-paradise-1.jpg",
        built: "Nature",
        bestTime: "Morning",
        season: "Spring",
        description: "Designated in 1955 as the very first Protected Landscape Area in the Czech Republic, this \
        captivating region was later recognized as a UNESCO Global Geopark for its outstanding geological heritage. \
        The romantic name 'Bohemian Paradise' was originally coined in the 1870s by intellectual guests at the \
        Sedmihorky spa who were mesmerized by the dramatic scenery. The landscape is defined by its spectacular \
        'rock cities'—vast labyrinths of sandstone towers, deep ravines, and narrow crevices sculpted by millions \
        of years of erosion from Cretaceous sediments. The most renowned of these formations is the 'Prachov Rocks', \
        a dense maze of stone pillars that has attracted rock climbers and hikers since the 19th century. \
        Rising above the deep pine forests are iconic landmarks such as the ruins of Trosky Castle, perched on \
        twin volcanic plugs, and the impeccably preserved medieval fortress of Kost Castle, located in a valley \
        rather than on a hill. The region is crisscrossed by the 'Golden Path', a historic red-marked hiking trail \
        connecting the most scenic viewpoints. Geologically, the area is also famous for Mount Kozákov, the highest \
        peak in the region, which has been known since prehistoric times as a rich finding place for semi-precious \
        stones, particularly olivine and the blood-red Czech garnet.",
        gallery: ["img/Paradise/1.jpg", "img/Paradise/2.jpg", "img/Paradise/3.jpg"]
        },
        {
        id: 44,
        title: "Sedlec Ossuary",
        location: "Kutná Hora",
        category: "Religious Sites",
        image: "img/attractions/sedlec-ossuary-1.jpg",
        built: "1400",
        bestTime: "Morning",
        season: "All year round",
        description: "Located in the suburbs of Kutná Hora beneath the Cemetery Church of All Saints, this small \
        Roman Catholic chapel is internationally renowned for its macabre interior decorations consisting \
        exclusively of human bones. The site's history as a prestigious burial ground began in 1278 when Henry, \
        the abbot of the local Cistercian monastery, sprinkled soil from Golgotha over the cemetery, making it \
        considered 'Holy Soil'. Following the devastation of the Black Death in the 14th century and the Hussite Wars, \
        the cemetery became overcrowded, eventually holding the remains of an estimated 40,000 to 70,000 individuals. \
        While the bones were originally stacked in pyramids by a half-blind monk in 1511, the current artistic \
        arrangement is the work of woodcarver František Rint, who was hired by the Schwarzenberg family in 1870 to \
        organize the ossuary. Rint cleaned and bleached the bones with chlorinated lime to create uniform sculptures, \
        including four massive bell-shaped mounds and a central chandelier that reportedly contains at least one of \
        every bone in the human body. Another masterpiece is the intricate coat of arms of the House of Schwarzenberg, \
        which depicts a raven pecking at the eye of a severed Turk’s head. Far from being merely a horror attraction, \
        the chapel serves as a profound 'memento mori', a spiritual reminder of the impermanence of life and the \
        equality of all before death.",
        gallery: ["img/Sedlec/1.jpg", "img/Sedlec/2.jpg", "img/Sedlec/3.jpg"]
        },
        {
        id: 45,
        title: "St. Barbara's Church",
        location: "Kutná Hora",
        category: "Religious Sites",
        image: "img/attractions/st-barbaras-church-1.jpg",
        built: "1388",
        bestTime: "Afternoon",
        season: "All year round",
        description: "Often cited as one of the most spectacular Gothic cathedrals in Central Europe, this \
        architectural masterpiece stands as a symbol of the immense power and independence of the medieval silver \
        mining city. Construction began in 1388 with the explicit intent of creating a structure that would rival St. \
        Vitus Cathedral in Prague, reflecting the fierce competition between the Kutná Hora burghers and the royal \
        apital. Dedicated to St. Barbara, the patron saint of miners who faced daily dangers underground, the church \
        took over 500 years to complete due to interruptions like the Hussite Wars, finally reaching its current form \
        in 1905. Its silhouette is instantly recognizable by its unique three-tented roof and an intricate system of \
        double flying buttresses that support the soaring nave. The interior is renowned for its complex net vaulting \
        designed by the master architect Benedikt Rejt and its rare medieval frescoes. Unlike typical religious art of \
        the era, these wall paintings depict secular scenes of mining and minting, offering a fascinating glimpse into \
        the daily lives of the workers who funded the church's creation. Today, it is the crowning jewel of the town's \
        UNESCO World Heritage listing.",
        gallery: ["img/Barbara/1.jpg", "img/Barbara/2.jpg", "img/Barbara/3.jpg"]
        },
        {
        id: 46,
        title: "Pilgrimage Church of St. John of Nepomuk",
        location: "Zelená hora",
        category: "Religious Sites",
        image: "img/attractions/zelena-hora-1.jpg",
        built: "1719",
        bestTime: "Sunny",
        season: "Summer",
        description: "Perched on a grassy knoll known as 'Green Hill' near Žďár nad Sázavou, this pilgrimage site is \
        the crowning masterpiece of the brilliant architect Jan Blažej Santini-Aichel. Inscribed on the UNESCO World \
        Heritage list in 1994, the structure is celebrated as the most original example of 'Baroque Gothic' architecture, \
        a unique style that fuses dynamic Baroque curves with expressive Gothic verticality. The entire complex, built \
        between 1719 and 1722, is strictly designed around the symbolism of the number five, referencing the five stars \
        that legend claims appeared around the head of St. John of Nepomuk at the moment of his martyrdom. Consequently, \
        the church is constructed on a five-pointed star ground plan, featuring five entrances, five chapels, and five \
        altars. This numerology extends to the surrounding ambit cloister, which is shaped like a ten-pointed star. \
        Another bizarre but central motif is the human tongue, symbolizing the saint's refusal to violate the seal of \
        confession; this shape is echoed in the lancet windows and the vaulting of the dome. The church remains a \
        singular architectural testament to the cult of Bohemia's most revered martyr, combining mathematical precision \
        with deep spiritual mysticism.",
        gallery: ["img/ZelenaHora/1.jpg", "img/ZelenaHora/2.jpg", "img/ZelenaHora/3.jpg"]
        },
        {
        id: 47,
        title: "Terezín Memorial",
        location: "Terezín",
        category: "Historic Towns & Squares",
        image: "img/attractions/terezin-memorial-1.jpg",
        built: "1780",
        bestTime: "Morning",
        season: "Spring",
        description: "Originally constructed in 1780 by Emperor Joseph II as a military stronghold named after his mother, \
        Empress Maria Theresa, this star-shaped fortress was designed to defend against Prussian expansion but never saw \
        actual combat. During World War II, the Nazi regime converted the dual complex into a repressive instrument of the \
        Holocaust. The 'Main Fortress'—the walled town itself—functioned as a Jewish ghetto and transit camp, while the \
        separate 'Small Fortress' served as a brutal Gestapo prison for political dissidents. Terezín is historically \
        notorious for its specific role in Nazi propaganda; in 1944, it was deceptively beautified to fool a visiting \
        International Red Cross delegation, a cynical charade later documented in the propaganda film 'The Führer \
        Gives a City to the Jews'. Despite overcrowding, malnutrition, and disease that claimed some 33,000 lives on-site, \
        the inmates maintained a remarkable cultural resistance, producing operas, concerts, and thousands of children's \
        drawings that are now celebrated globally. Of the approximately 144,000 Jews imprisoned here, nearly 88,000 were \
        subsequently deported to extermination camps in the East, primarily Auschwitz. Today, the entire town serves as a \
        solemn National Cultural Monument dedicated to the victims of political and racial persecution.",
        gallery: ["img/Terezin/1.jpg", "img/Terezin/2.jpg", "img/Terezin/3.jpg"]
        },
        {
        id: 48,
        title: "Villa Tugendhat",
        location: "Brno",
        category: "Historic Towns & Squares",
        image: "img/attractions/villa-tugendhat-1.jpg",
        built: "1930",
        bestTime: "Book ahead",
        season: "All year round",
        description: "Completed in 1930 on a sloping plot in the Černá Pole district, this functionalist masterpiece was \
        designed by the renowned architect Ludwig Mies van der Rohe. It stands as the only example of modern architecture \
        in the Czech Republic inscribed on the UNESCO World Heritage List, recognized for its revolutionary 'less is more' \
        philosophy. Built for the textile industrialists Fritz and Greta Tugendhat, the villa pioneered the use of a steel \
        skeleton frame, which allowed for an unprecedented open-plan layout free of load-bearing walls. The interior is \
        celebrated for its lavish use of exotic materials, most notably the famous 'onyx wall', a translucent slab of \
        honey-colored stone from the Atlas Mountains that glows fiery red when illuminated by the setting sun. Technological \
        innovations were equally advanced, featuring a sophisticated air conditioning system and massive floor-to-ceiling \
        glass windows that retract electrically into the basement to merge the living space with the garden. After the \
        family fled the Nazi occupation in 1938, the building suffered decades of neglect, serving variously as a \
        Gestapo office, a Soviet horse stable, and a children’s rehabilitation center. Historically, it gained modern \
        political significance in 1992 as the site where the treaty dissolving Czechoslovakia into two independent nations \
        was signed.",
        gallery: ["img/Tugendhat/1.jpg", "img/Tugendhat/2.jpg", "img/Tugendhat/3.jpg"]
        },
        {
        id: 49,
        title: "Holy Trinity Column",
        location: "Olomouc",
        category: "Religious Sites",
        image: "img/attractions/holy-trinity-column-1.jpg",
        built: "1716",
        bestTime: "Anytime",
        season: "All year round",
        description: "Dominating the Upper Square of Olomouc, this monumental plague column is inscribed on the UNESCO \
        World Heritage list and stands as the largest group of Baroque statues in Central Europe. Rising to a height of \
        35 meters, the structure was constructed between 1716 and 1754 as a spectacular expression of gratitude for the \
        end of a devastating plague epidemic and a symbol of Catholic devotion. Uniquely, the project was driven by \
        intense local patriotism; the master stonemason Václav Render famously insisted that all artists and craftsmen \
        working on the monument must be citizens of Olomouc, distinguishing it from similar structures built by traveling \
        Italian masters. The column houses a small chapel within its base and is adorned with 18 colossal stone sculptures \
        of saints and 12 light-bearer figures, all surmounted by a gilded copper sculpture of the Holy Trinity. \
        The consecration was a significant historical event attended by Empress Maria Theresa and her husband, Emperor \
        Francis I. A famous episode occurred during the Prussian siege of 1758 when the monument was struck by artillery fire; \
        citizens courageously petitioned the Prussian general to spare the sacred site, and today, a gilded replica of a \
        cannonball remains embedded in the stone to commemorate its miraculous survival.",
        gallery: ["img/Trinity/1.jpg", "img/Trinity/2.jpg", "img/Trinity/3.jpg"]
        },
        {
        id: 50,
        title: "Ještěd Tower",
        location: "Liberec",
        category: "Historic Towns & Squares",
        image: "img/attractions/jested-tower-1.jpg",
        built: "1973",
        bestTime: "Sunset",
        season: "Winter/Summer",
        description: "Perched on the highest peak of the Ještěd-Kozákov Ridge at 1,012 meters, this futuristic \
        structure is a unique fusion of architecture and engineering that serves as the symbol of the Liberec region. \
        Designed by the visionary architect Karel Hubáček between 1963 and 1966 to replace a stone mountain hut that \
        had been destroyed by fire, the tower functions simultaneously as a television transmitter, a weather station, \
        a hotel, and a panoramic restaurant. Its distinct hyperboloid shape was ingeniously chosen to naturally \
        extend the silhouette of the mountain while aerodynamically withstanding the extreme weather conditions at the summit. \
        This innovative design earned Hubáček the prestigious Auguste Perret Prize from the International Union of \
        Architects in 1969, making it the most internationally acclaimed piece of 20th-century Czech architecture. \
        The 94-meter tall aluminum-clad tower evokes a sci-fi spaceship that has landed on the peak, an impression \
        playfully reinforced by the bronze statue 'The Little Martian' by Jaroslav Róna installed near the entrance. \
        The interior originally featured distinct 'space age' glass and ceramic elements designed by Otakar Binar. \
        It is currently a National Cultural Monument and remains on the tentative list for UNESCO World Heritage status.",
        gallery: ["img/Jested/1.jpg", "img/Jested/2.jpg", "img/Jested/3.jpg"]
        }
        ];

        // PAGE INITIALIZATION & PARAMETER PARSING
        const params = new URLSearchParams(window.location.search);
        const currentId = parseInt(params.get('id'));

        // DATA RETRIEVAL
        // Attempt to find the specific landmark in the global data array using the ID.
        let item = EXPLORE_DATA.find(place => place.id === currentId);

        // GALLERY STATE MANAGEMENT
        let currentGalleryIndex = 0;
        let currentGalleryImages = [];

        //  RENDER CONTENT TO DOM
        if (item) {
            // Bind text and image data to HTML elements
            document.getElementById('detail-image').src = item.image;
            document.getElementById('detail-title').textContent = item.title;
            document.getElementById('detail-location').textContent = item.location;
            document.getElementById('detail-category').textContent = item.category;

            // Handle optional fields with defaults
            document.getElementById('detail-built').textContent = item.built || "N/A";
            document.getElementById('detail-time').textContent = item.bestTime || "N/A";
            document.getElementById('detail-season').textContent = item.season || "N/A";
            document.getElementById('detail-desc').textContent = item.description;

            // Update browser tab title
            document.title = item.title + " - Explore Czech Republic";

            // PREPARE GALLERY DATA
            // Use the specific 'gallery' array if it exists; otherwise, create a single-item array using the main image.
            if (item.gallery && item.gallery.length > 0) {
                currentGalleryImages = item.gallery;
            } else {
                // Fallback: If no extra photos exist, just use the main image for the lightbox
                currentGalleryImages = [item.image];
            }
        } else {
            // Error State: Item not found and no ID provided
            document.querySelector('.detail-info-box').innerHTML = "<h1>Not Found</h1>";
            document.getElementById('detail-image').style.display = 'none';
            document.getElementById('open-gallery-btn').style.display = 'none';
        }

        // MODAL GALLERY LOGIC

        const modal = document.getElementById("myModal");
        const modalImg = document.getElementById("img01");
        const btnOpen = document.getElementById("open-gallery-btn");
        const spanClose = document.getElementsByClassName("close-modal")[0];
        const btnNext = document.getElementById("next-photo-btn");

        // Open Modal Handler
        btnOpen.onclick = function() {
            modal.style.display = "block";
            currentGalleryIndex = 0; // Reset index to the first image
            modalImg.src = currentGalleryImages[currentGalleryIndex];
        }

        // Close Modal Handler (X Button)
        spanClose.onclick = function() {
            modal.style.display = "none";
        }

        // Close Modal Handler (Clicking Outside the Image)
        modal.onclick = function(event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        }

        // Next Image Navigation Handler
        btnNext.onclick = function(event) {
            // Stop propagation to prevent the modal background click handler from firing (which would close the modal)
            event.stopPropagation();

            currentGalleryIndex++;
            
            // Loop back to the start if we reach the end of the array
            if (currentGalleryIndex >= currentGalleryImages.length) {
                currentGalleryIndex = 0;
            }
            modalImg.src = currentGalleryImages[currentGalleryIndex];
        }