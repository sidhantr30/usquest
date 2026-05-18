import type { StateData } from "./types";
import type { V1StateId } from "./config";

export const STATES: Record<V1StateId, StateData> = {
  wa: {
    id: "wa",
    name: "Washington",
    identity: {
      capital: "Olympia",
      largestCity: "Seattle",
      otherCities: ["Spokane", "Tacoma", "Bellevue", "Vancouver"],
      nickname: "The Evergreen State",
      yearAdmitted: 1889,
      admittedOrder: 42,
      flagDescription:
        "Green field with the state seal (a portrait of George Washington) in the center — the only US state flag featuring a person.",
    },
    geography: {
      region: "West",
      borders: ["id", "or"],
      area: "71,362 sq mi (18th largest)",
      population: "~7.8 million (13th)",
      climate:
        "Marine and wet west of the Cascades; semi-arid and sunny east of the Cascades. Two very different climates in one state.",
      biome: ["forest", "coastal", "mountains"],
      highestPeak: { name: "Mount Rainier", height: "14,411 ft (an active stratovolcano)" },
      rivers: ["Columbia River (forms most of the southern border with Oregon)", "Snake", "Yakima"],
      lakes: ["Lake Washington", "Lake Chelan (one of the deepest US lakes)"],
      coastline: "Pacific coast plus the protected waters of Puget Sound",
      landmarks: ["Mount Rainier", "Space Needle", "Puget Sound", "Mount St. Helens"],
      nationalParks: ["Mount Rainier", "Olympic", "North Cascades"],
      knownFor: [
        "Big Tech (Microsoft + Amazon are headquartered here)",
        "Boeing and aerospace",
        "Apples (#1 producer in the US)",
        "Coffee culture (Starbucks started in Seattle)",
      ],
      subregions: [
        { id: "western", label: "Western WA", cities: ["Seattle", "Tacoma", "Olympia", "Bellevue"] },
        { id: "eastern", label: "Eastern WA", cities: ["Spokane", "Yakima", "Tri-Cities"] },
      ],
    },
    history: {
      admission:
        "Became the 42nd state in 1889 after the Northern Pacific Railroad connected it to the rest of the country. Named after George Washington — the only state named for a US president.",
      nativeNations: ["Coast Salish peoples", "Chinook", "Yakama", "Nez Perce"],
      bigEvents: [
        "Lewis & Clark's expedition reached the Pacific Ocean here in 1805.",
        "Mount St. Helens erupted in 1980 — one of the most destructive volcanic events in US history.",
        "Microsoft founded in 1975 and Amazon in 1994 turned Seattle into a global tech hub.",
      ],
      famousPeople: [
        {
          name: "Bill Gates",
          description:
            "Co-founded Microsoft in 1975, building it into one of the world's biggest companies. Born and raised in Seattle.",
          subregion: "western",
        },
      ],
    },
  },

  or: {
    id: "or",
    name: "Oregon",
    identity: {
      capital: "Salem",
      largestCity: "Portland",
      otherCities: ["Eugene", "Bend", "Gresham"],
      nickname: "The Beaver State",
      yearAdmitted: 1859,
      admittedOrder: 33,
      flagDescription:
        "The only US state flag that is two-sided — state seal on the front, a beaver on the back.",
    },
    geography: {
      region: "West",
      borders: ["wa", "id", "nv", "ca"],
      area: "98,379 sq mi (9th largest)",
      population: "~4.2 million (27th)",
      climate:
        "Wet and mild on the Pacific coast and west of the Cascades; high-desert and dry to the east.",
      biome: ["forest", "mountains", "coastal", "desert"],
      highestPeak: { name: "Mount Hood", height: "11,239 ft (a dormant stratovolcano)" },
      rivers: ["Columbia River (northern border)", "Willamette", "Snake (eastern border)"],
      lakes: ["Crater Lake — deepest lake in the US at 1,949 ft"],
      coastline: "Pacific coast (~362 miles of rugged shoreline)",
      landmarks: ["Crater Lake", "Multnomah Falls", "Oregon Coast", "Mount Hood"],
      nationalParks: ["Crater Lake National Park"],
      knownFor: [
        "Crater Lake — deepest in the US",
        "End of the Oregon Trail",
        "Massive forests and lumber",
        "Nike (headquartered in Beaverton)",
      ],
    },
    history: {
      admission:
        "Became the 33rd state in 1859, the end point of the Oregon Trail — a 2,000-mile wagon journey from Missouri that brought hundreds of thousands of pioneers west.",
      nativeNations: ["Chinook", "Nez Perce", "Klamath", "Modoc", "Cayuse"],
      bigEvents: [
        "Lewis & Clark's expedition reached the Pacific Ocean at the mouth of the Columbia River in 1805.",
        "The Oregon Trail (1840s–1860s) carried about 400,000 settlers west — one of the largest migrations in US history.",
        "Crater Lake became the 5th National Park in the US in 1902.",
      ],
      famousPeople: [],
    },
  },

  ca: {
    id: "ca",
    name: "California",
    identity: {
      capital: "Sacramento",
      largestCity: "Los Angeles",
      otherCities: ["San Diego", "San Jose", "San Francisco", "Fresno"],
      nickname: "The Golden State",
      yearAdmitted: 1850,
      admittedOrder: 31,
      flagDescription:
        "White field with a grizzly bear walking on green grass above a red star — the 'California Republic' flag, dating to a brief 1846 rebellion against Mexican rule.",
    },
    geography: {
      region: "West",
      borders: ["or", "nv", "az"],
      area: "163,696 sq mi (3rd largest, after Alaska and Texas)",
      population: "~39 million (1st — most populous state)",
      climate:
        "Mediterranean along the coast (mild winters, dry summers); alpine in the Sierra Nevada; hot desert in the southeast.",
      biome: ["coastal", "mountains", "desert", "forest"],
      highestPeak: {
        name: "Mount Whitney",
        height: "14,505 ft — the highest peak in the lower 48 states",
      },
      rivers: ["Sacramento", "San Joaquin", "Colorado (forms the southeastern border)"],
      lakes: ["Lake Tahoe (huge alpine lake shared with Nevada)", "Salton Sea"],
      coastline: "Pacific coast, ~840 miles long",
      landmarks: [
        "Golden Gate Bridge",
        "Hollywood Sign",
        "Yosemite Valley",
        "Death Valley (lowest point in North America at -282 ft)",
        "Big Sur coastline",
      ],
      nationalParks: [
        "Yosemite",
        "Sequoia",
        "Kings Canyon",
        "Death Valley",
        "Joshua Tree",
        "Redwood",
        "Lassen Volcanic",
        "Pinnacles",
        "Channel Islands",
      ],
      knownFor: [
        "Hollywood and the movie industry",
        "Silicon Valley and the tech industry",
        "Largest agriculture economy in the US",
        "Napa Valley wine",
        "Disneyland",
      ],
      subregions: [
        {
          id: "socal",
          label: "Southern California (SoCal)",
          cities: ["Los Angeles", "San Diego", "Long Beach", "Anaheim"],
        },
        {
          id: "norcal",
          label: "Northern California (NorCal)",
          cities: ["San Francisco", "San Jose", "Oakland", "Sacramento"],
        },
        {
          id: "central",
          label: "Central Valley",
          cities: ["Fresno", "Bakersfield", "Stockton", "Modesto"],
        },
      ],
    },
    history: {
      admission:
        "Became the 31st state in 1850, just two years after the Mexican-American War ended and the Gold Rush of 1848 brought hundreds of thousands of people racing west.",
      nativeNations: [
        "More than 100 distinct tribes — including Yokuts, Miwok, Chumash, Ohlone, Cahuilla, and Mojave",
      ],
      bigEvents: [
        "Gold discovered at Sutter's Mill in 1848, sparking the Gold Rush. Newcomers were called '49ers.'",
        "Mexico ceded California (and much of the Southwest) to the US in 1848 at the end of the Mexican-American War.",
        "Hollywood became the world's film capital starting in the 1910s.",
        "Silicon Valley became the heart of the global tech industry beginning in the 1970s.",
      ],
      famousPeople: [
        {
          name: "Kobe Bryant",
          description:
            "Won 5 NBA championships with the Los Angeles Lakers — one of the greatest basketball players of all time.",
          subregion: "socal",
        },
        {
          name: "Ronald Reagan",
          description:
            "40th US President. Governor of California (1967–1975) before becoming president.",
          subregion: "socal",
        },
      ],
    },
  },

  nv: {
    id: "nv",
    name: "Nevada",
    identity: {
      capital: "Carson City",
      largestCity: "Las Vegas",
      otherCities: ["Henderson", "Reno", "North Las Vegas"],
      nickname: "The Silver State / Battle Born State",
      yearAdmitted: 1864,
      admittedOrder: 36,
      flagDescription:
        "Cobalt blue with the state name and a wreath of sagebrush in the upper-left corner. 'Battle Born' refers to its admission during the Civil War.",
    },
    geography: {
      region: "West",
      borders: ["ca", "or", "id", "ut", "az"],
      area: "110,572 sq mi (7th largest)",
      population: "~3.2 million (32nd)",
      climate: "Arid desert across most of the state; alpine in the Sierra Nevada and Ruby Mountains.",
      biome: ["desert", "mountains"],
      highestPeak: { name: "Boundary Peak", height: "13,140 ft" },
      rivers: ["Colorado (forms a small southeast border)", "Humboldt", "Truckee"],
      lakes: [
        "Lake Tahoe (shared with California)",
        "Lake Mead — the largest reservoir in the US, created by Hoover Dam",
      ],
      landmarks: ["Las Vegas Strip", "Hoover Dam", "Lake Tahoe", "Area 51"],
      nationalParks: ["Great Basin National Park"],
      knownFor: [
        "Las Vegas casinos, shows, and entertainment",
        "The driest state in the US",
        "Silver and gold mining (the 'Silver State')",
        "Hoover Dam — one of the largest dams in the world",
      ],
    },
    history: {
      admission:
        "Became the 36th state in 1864, fast-tracked during the Civil War to support President Lincoln's re-election and the 13th Amendment — hence the nickname 'Battle Born.'",
      nativeNations: ["Paiute", "Shoshone", "Washoe"],
      bigEvents: [
        "Comstock Lode silver discovery in 1859 brought a massive mining boom.",
        "Hoover Dam was completed in 1936 — at the time, the largest concrete structure ever built.",
        "Las Vegas grew into the world's gambling and entertainment capital after WWII.",
      ],
      famousPeople: [],
    },
  },

  id: {
    id: "id",
    name: "Idaho",
    identity: {
      capital: "Boise",
      largestCity: "Boise",
      otherCities: ["Meridian", "Nampa", "Idaho Falls"],
      nickname: "The Gem State",
      yearAdmitted: 1890,
      admittedOrder: 43,
      flagDescription: "Blue field with the state seal in the center.",
    },
    geography: {
      region: "West",
      borders: ["wa", "or", "nv", "ut", "wy", "mt"],
      area: "83,569 sq mi (14th largest)",
      population: "~1.9 million (38th)",
      climate: "Semi-arid in the south, alpine and snowy in the mountainous north.",
      biome: ["mountains", "forest", "plains"],
      highestPeak: { name: "Borah Peak", height: "12,667 ft" },
      rivers: [
        "Snake River (cuts a huge arc across the state)",
        "Salmon River — the 'River of No Return,' longest river entirely within one state",
        "Clearwater",
      ],
      lakes: ["Lake Pend Oreille", "Lake Coeur d'Alene"],
      landmarks: [
        "Shoshone Falls (taller than Niagara!)",
        "Sawtooth Mountains",
        "Hells Canyon — the deepest river gorge in North America, deeper than the Grand Canyon",
        "Craters of the Moon",
      ],
      nationalParks: ["A small slice of Yellowstone reaches into eastern Idaho"],
      knownFor: [
        "Potatoes (#1 producer in the US)",
        "Hells Canyon — deepest gorge in North America",
        "Sun Valley — the first destination ski resort in America (1936)",
        "Gemstones (the 'Gem State')",
      ],
    },
    history: {
      admission: "Became the 43rd state in 1890.",
      nativeNations: ["Nez Perce", "Shoshone", "Bannock", "Coeur d'Alene"],
      bigEvents: [
        "Lewis & Clark passed through Idaho in 1805 on their way to the Pacific.",
        "Gold strikes in the 1860s sparked rapid settlement of Idaho Territory.",
        "Sun Valley opened in 1936 — the first purpose-built ski resort in the US.",
      ],
      famousPeople: [],
    },
  },

  ut: {
    id: "ut",
    name: "Utah",
    identity: {
      capital: "Salt Lake City",
      largestCity: "Salt Lake City",
      otherCities: ["West Valley City", "West Jordan", "Provo", "Orem"],
      nickname: "The Beehive State",
      yearAdmitted: 1896,
      admittedOrder: 45,
      flagDescription:
        "Redesigned in 2024 — a bold five-pointed star above a beehive (symbol of industry and the LDS pioneers), with red, blue, and gold stripes.",
    },
    geography: {
      region: "West",
      borders: ["id", "wy", "co", "az", "nv"],
      area: "84,897 sq mi (13th largest)",
      population: "~3.4 million (30th)",
      climate: "Arid to semi-arid; alpine and snowy in the Wasatch Range.",
      biome: ["desert", "mountains", "plains"],
      highestPeak: { name: "Kings Peak", height: "13,528 ft" },
      rivers: ["Colorado", "Green", "Bear"],
      lakes: [
        "Great Salt Lake — the largest saltwater lake in the Western Hemisphere",
        "Lake Powell (shared with Arizona)",
        "Bear Lake",
      ],
      landmarks: [
        "Great Salt Lake",
        "Bonneville Salt Flats",
        "Delicate Arch (Arches NP)",
        "The Wave (Coyote Buttes)",
      ],
      nationalParks: [
        "Zion",
        "Bryce Canyon",
        "Arches",
        "Canyonlands",
        "Capitol Reef (together known as the 'Mighty 5')",
      ],
      knownFor: [
        "Five national parks — 'The Mighty 5'",
        "Salt Lake City is the headquarters of The Church of Jesus Christ of Latter-day Saints (Mormons)",
        "Hosted the 2002 Winter Olympics",
        "World-class skiing — 'The Greatest Snow on Earth' is the state slogan",
      ],
    },
    history: {
      admission:
        "Became the 45th state in 1896, after the LDS Church renounced polygamy. The state is named after the Ute people.",
      nativeNations: ["Ute (the state is named after them)", "Paiute", "Shoshone", "Navajo", "Goshute"],
      bigEvents: [
        "Brigham Young led the Mormon pioneers to the Salt Lake Valley in 1847.",
        "The Transcontinental Railroad was completed at Promontory Summit, Utah, in 1869 — connecting the country coast to coast.",
        "Salt Lake City hosted the 2002 Winter Olympics.",
      ],
      famousPeople: [],
    },
  },

  az: {
    id: "az",
    name: "Arizona",
    identity: {
      capital: "Phoenix",
      largestCity: "Phoenix",
      otherCities: ["Tucson", "Mesa", "Chandler", "Scottsdale"],
      nickname: "The Grand Canyon State",
      yearAdmitted: 1912,
      admittedOrder: 48,
      flagDescription:
        "A copper-colored star in the center (for AZ's copper mining), with 13 red and yellow rays representing the original 13 colonies and Arizona sunsets.",
    },
    geography: {
      region: "West",
      borders: ["ca", "nv", "ut", "nm"],
      area: "113,990 sq mi (6th largest)",
      population: "~7.4 million (14th)",
      climate:
        "Sonoran Desert in the south (hot summers, mild winters); higher elevations are forested and snowy in winter.",
      biome: ["desert", "mountains", "forest", "plains"],
      highestPeak: { name: "Humphreys Peak", height: "12,633 ft" },
      rivers: [
        "Colorado River (carved the Grand Canyon over 6 million years)",
        "Gila",
        "Little Colorado",
      ],
      lakes: ["Lake Powell", "Lake Mead", "Lake Havasu"],
      landmarks: [
        "Grand Canyon",
        "Monument Valley",
        "Saguaro cactus forests",
        "Antelope Canyon",
        "Sedona red rocks",
      ],
      nationalParks: ["Grand Canyon", "Petrified Forest", "Saguaro"],
      knownFor: [
        "The Grand Canyon — one of the Seven Natural Wonders of the World",
        "Sonoran Desert and giant saguaro cacti (found nowhere else)",
        "Copper mining (5 Cs of Arizona: Copper, Cattle, Cotton, Citrus, Climate)",
        "Retirement and snowbird destination",
      ],
    },
    history: {
      admission:
        "Became the 48th state in 1912 — the last state added to the contiguous United States. Originally part of land Mexico ceded to the US in 1848, plus the Gadsden Purchase in 1854.",
      nativeNations: [
        "Navajo (the largest Native American reservation in the US is here)",
        "Hopi",
        "Apache",
        "Tohono O'odham",
      ],
      bigEvents: [
        "Mexico ceded the area in 1848 (Mexican-American War); the Gadsden Purchase added the southern strip in 1854.",
        "The Grand Canyon became a National Park in 1919.",
        "Hoover Dam (on the Nevada border) was completed in 1936 and created Lake Mead.",
      ],
      famousPeople: [],
    },
  },

  nm: {
    id: "nm",
    name: "New Mexico",
    identity: {
      capital: "Santa Fe",
      largestCity: "Albuquerque",
      otherCities: ["Las Cruces", "Rio Rancho", "Santa Fe"],
      nickname: "Land of Enchantment",
      yearAdmitted: 1912,
      admittedOrder: 47,
      flagDescription:
        "A red Zia sun symbol on a bright yellow field — adopted from the Zia Pueblo, representing the four sacred directions.",
    },
    geography: {
      region: "West",
      borders: ["az", "co", "ok", "tx"],
      area: "121,590 sq mi (5th largest)",
      population: "~2.1 million (36th)",
      climate: "Arid desert in the south; alpine and snowy in the northern mountains.",
      biome: ["desert", "mountains", "plains"],
      highestPeak: { name: "Wheeler Peak", height: "13,167 ft" },
      rivers: ["Rio Grande (cuts the state north to south)", "Pecos", "San Juan"],
      lakes: ["Elephant Butte Reservoir"],
      landmarks: [
        "White Sands — the world's largest gypsum dune field",
        "Carlsbad Caverns — a massive cave system",
        "Taos Pueblo (continuously inhabited for over 1,000 years)",
        "Roswell (famous for the 1947 UFO incident)",
      ],
      nationalParks: ["Carlsbad Caverns", "White Sands"],
      knownFor: [
        "Santa Fe — the oldest state capital in the US (founded 1610)",
        "Trinity Site — where the first atomic bomb was tested in 1945",
        "Green chile (and red chile) — the state question is literally 'red or green?'",
        "19 Pueblo nations and rich Native + Hispanic culture",
      ],
    },
    history: {
      admission:
        "Became the 47th state in 1912 — same year as Arizona, and the 47th of 48 contiguous states.",
      nativeNations: [
        "19 Pueblo nations (Acoma, Taos, Zuni, and more)",
        "Navajo",
        "Apache",
      ],
      bigEvents: [
        "Santa Fe was founded by the Spanish in 1610 — the oldest state capital in the US.",
        "The Santa Fe Trail (1821–1880) was a major trade route connecting Missouri to New Mexico.",
        "The first atomic bomb was detonated at the Trinity Site in July 1945, ending years of secret work at Los Alamos.",
      ],
      famousPeople: [],
    },
  },

  co: {
    id: "co",
    name: "Colorado",
    identity: {
      capital: "Denver",
      largestCity: "Denver",
      otherCities: ["Colorado Springs", "Aurora", "Fort Collins"],
      nickname: "The Centennial State",
      yearAdmitted: 1876,
      admittedOrder: 38,
      flagDescription:
        "Blue and white horizontal stripes with a red 'C' encircling a yellow disc — for the Spanish 'colorado' (red/colored) and Colorado's many sunny days.",
    },
    geography: {
      region: "West",
      borders: ["wy", "ne", "ks", "ok", "nm", "ut"],
      area: "104,094 sq mi (8th largest)",
      population: "~5.8 million (21st)",
      climate:
        "Semi-arid on the eastern plains; alpine and snowy in the Rocky Mountains. Highest mean elevation of any US state (6,800 ft).",
      biome: ["plains", "mountains"],
      highestPeak: {
        name: "Mount Elbert",
        height: "14,440 ft — the highest peak in the Rocky Mountains",
      },
      rivers: [
        "Colorado River (originates here!)",
        "Rio Grande (originates here!)",
        "Arkansas",
        "South Platte",
      ],
      lakes: ["Grand Lake — largest natural lake in the state"],
      landmarks: [
        "Pikes Peak",
        "Garden of the Gods",
        "Mesa Verde cliff dwellings",
        "Maroon Bells (near Aspen)",
      ],
      nationalParks: [
        "Rocky Mountain",
        "Mesa Verde",
        "Great Sand Dunes",
        "Black Canyon of the Gunnison",
      ],
      knownFor: [
        "The Rocky Mountains and skiing (Aspen, Vail, Breckenridge)",
        "Highest mean elevation of any US state",
        "58 'fourteeners' — peaks over 14,000 ft",
        "Denver Broncos (NFL) and Colorado Rockies (MLB)",
      ],
    },
    history: {
      admission:
        "Became the 38th state in 1876 — exactly 100 years after the Declaration of Independence, which is why it's called 'The Centennial State.'",
      nativeNations: ["Ute", "Arapaho", "Cheyenne"],
      bigEvents: [
        "Pikes Peak Gold Rush in 1859 brought a wave of settlers — 'Pikes Peak or Bust' was their slogan.",
        "Mesa Verde's cliff dwellings were built by the Ancestral Pueblo people from about 600 to 1300 CE.",
        "Rocky Mountain National Park was established in 1915.",
      ],
      famousPeople: [],
    },
  },

  wy: {
    id: "wy",
    name: "Wyoming",
    identity: {
      capital: "Cheyenne",
      largestCity: "Cheyenne",
      otherCities: ["Casper", "Laramie", "Gillette"],
      nickname: "The Equality State / Cowboy State",
      yearAdmitted: 1890,
      admittedOrder: 44,
      flagDescription:
        "A white bison silhouette on a blue field, with the state seal branded on its side.",
    },
    geography: {
      region: "West",
      borders: ["mt", "sd", "ne", "co", "ut", "id"],
      area: "97,818 sq mi (10th largest)",
      population: "~580,000 (50th — least populous state)",
      climate: "Semi-arid and continental; alpine and snowy in the mountains.",
      biome: ["plains", "mountains"],
      highestPeak: { name: "Gannett Peak", height: "13,809 ft" },
      rivers: ["Yellowstone", "Snake", "North Platte", "Green"],
      lakes: ["Yellowstone Lake", "Jackson Lake"],
      landmarks: [
        "Old Faithful Geyser",
        "Grand Teton mountain range",
        "Devils Tower (the first US National Monument, 1906)",
        "Yellowstone's hot springs and bison herds",
      ],
      nationalParks: [
        "Yellowstone — the world's first national park (1872)",
        "Grand Teton",
      ],
      knownFor: [
        "Yellowstone — the first national park in the world",
        "Least populous state in the US",
        "First place in the world to give women the right to vote (1869, as a territory)",
        "Cowboy and ranch culture",
      ],
    },
    history: {
      admission:
        "Became the 44th state in 1890. As a territory in 1869, Wyoming was the first place in the world to grant women the full right to vote — hence 'The Equality State.'",
      nativeNations: ["Shoshone", "Arapaho", "Cheyenne", "Crow"],
      bigEvents: [
        "Yellowstone became the world's first national park in 1872.",
        "Wyoming Territory granted women the right to vote in 1869 — 51 years before the 19th Amendment.",
        "Grand Teton National Park was created in 1929.",
      ],
      famousPeople: [],
    },
  },
};
