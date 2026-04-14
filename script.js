// =========================================================================
// COLLEGE NAVIGATION SYSTEM - MASTER CONTROLLER (FRONTEND ENGINE)
// =========================================================================

// GLOBALS
let map;
let userMarker = null;
let navMarker = null;
let userLocation = null;
let directionsService;
let directionsRenderer;
let isFetchingRoute = false;
let isNavigatingMode = false;
let geoWatchId = null;

// INDOOR SYSTEM VARIABLES
let selectedDestinationCoordinates = null;
let selectedLocationItem = null;
let indoorStepsData = [];
let currentIndoorStepIndex = 0;

// =====================================
// PART 2: STATIC DATA ARCHITECTURE
// =====================================
const LOCATIONS = {
    CB: { lat: 16.494342431933177, lng: 80.4992248476366 },
    AB1: { lat: 16.495553165299246, lng: 80.50038884895339 },
    AB2: { lat: 16.4957435622193, lng: 80.49815677622212 },
    ROCKPLAZA: { lat: 16.49473540076018, lng: 80.49797592049973 },
    FOODSTREET: { lat: 16.493645408269003, lng: 80.4984381389075 }
};

const SEARCH_DATA = [
    { name: "CB420", block: "CB", room: 420 },
    { name: "Dr. Ramesh", block: "CB", room: 420 },
    { name: "AI Lab", block: "CB", room: 210 },
    { name: "AI Class", block: "CB", room: 201 },
    { name: "Central Library", block: "CB", room: 101 },
    { name: "Academic Block 1", block: "AB1", room: null },
    { name: "Academic Block 2", block: "AB2", room: null },
    { name: "Central Block", block: "CB", room: null },
    { name: "Rock Plaza", block: "ROCKPLAZA", room: null },
    { name: "Food Street", block: "FOODSTREET", room: null }
];

const FACULTY_DATA = [
    { id: "70003", name: "Hari Seetha", room: "CB-222" },
    { id: "70004", name: "Srinivas S", room: "AB-2-G23-A" },
    { id: "70005", name: "Madhusudhana Rao N", room: "AB-1-G36" },
    { id: "70006", name: "Satyanarayana Badeti", room: "AB-2-G23-J" },
    { id: "70007", name: "John Pradeep D", room: "AB-1-G-31" },
    { id: "70009", name: "Pankaj Balkrishna Tambe", room: "AB-1-145" },
    { id: "70011", name: "Maddikera Kalyan Chakravarthi", room: null },
    { id: "70012", name: "Khadheer Pasha Sk", room: "AB-1-125" },
    { id: "70015", name: "Sudhakar M", room: "AB-2-G23-B" },
    { id: "70016", name: "Dilipkumar Mohanty", room: "AB-1-310-H" },
    { id: "70020", name: "Rama Sreekanth P S", room: "CB-413" },
    { id: "70022", name: "Phani Kumar M", room: "AB-2-G23-C" },
    { id: "70023", name: "Soubhagya Sankar Barpanda", room: "CB-427-C" },
    { id: "70027", name: "Purnachand Nalluri", room: "AB-1-128" },
    { id: "70029", name: "Ajith Jubilson E", room: "CB-407-A" },
    { id: "70030", name: "Santanu Mandal", room: "AB-2-320-B" },
    { id: "70031", name: "Roopas Kiran Sirugudu", room: "AB-1-G36" },
    { id: "70032", name: "Hussain Syed", room: "CB-227-D" },
    { id: "70033", name: "Sudagar J", room: "AB-1-214" },
    { id: "70034", name: "Deepasikha Mishra", room: "AB-1-326-G" },
    { id: "70041", name: "Venkatrajam Marka", room: "AB-1-229-A" },
    { id: "70049", name: "Pavan Kumar Y V", room: "AB-1-129" },
    { id: "70051", name: "Saroj Kumar Panigrahy", room: "CB-320-B" },
    { id: "70053", name: "Ravindra Dhuli", room: "AB-1-313-A" },
    { id: "70054", name: "Asish Kumar Dalai", room: "CB-327-K" },
    { id: "70055", name: "Umakanta Nanda", room: "AB-1-422-G" },
    { id: "70058", name: "Debajit Goswami", room: "AB-1-214" },
    { id: "70059", name: "Deepak Ch", room: "AB-1-329-I" },
    { id: "70060", name: "Anoop Kumar Mishra", room: "AB-1-328-A" },
    { id: "70061", name: "Sameeulla Khan Md", room: "AB-1-G36" },
    { id: "70063", name: "Arun Kumar Sinha", room: "AB-1-328-D" },
    { id: "70064", name: "Manoj Kumar Mishra", room: "AB-1-G-31" },
    { id: "70066", name: "Ravi Sankar Barpanda", room: "CB-115-A" },
    { id: "70069", name: "Ambuj Sharma", room: "AB-1-328-I" },
    { id: "70071", name: "Hari Kishan Kondaveeti", room: "CB-G05-B" },
    { id: "70077", name: "Jayendra Kumar", room: "AB-1-422-F" },
    { id: "70078", name: "Sudha Ellison Mathe", room: "CB-206" },
    { id: "70079", name: "Nandha Kumar R", room: "CB-421" },
    { id: "70081", name: "Nuthakki Venkata Rajasekhar", room: "AB-1-229-B" },
    { id: "70082", name: "Manoj Kumar Gupta", room: "AB-1-424-D" },
    { id: "70084", name: "Sibi Chakkaravarthy S", room: "CB-222" },
    { id: "70087", name: "Sudhakar Ilango S", room: "CB-320-C" },
    { id: "70089", name: "Manmadha Rao Banki", room: "AB-1-422-A" },
    { id: "70090", name: "Sunny Dayal Vanambathina", room: "AB-1-214" },
    { id: "70092", name: "Manikanta Ravindra Kumar Vakkalagadda", room: "AB-1-144" },
    { id: "70097", name: "Komandla Mahipal Reddy", room: "AB-2-G23-E" },
    { id: "70098", name: "Vemula Ramakrishna Reddy", room: "AB-2-G23-I" },
    { id: "70103", name: "Aravapalli Rama Satish", room: "CB-408-H" },
    { id: "70104", name: "Nagaraju Devarakonda", room: "CB-G05-G" },
    { id: "70105", name: "Samineni Peddakrishna", room: "AB-1-422-D" },
    { id: "70106", name: "Paramasivam R", room: "AB-2-125-E" },
    { id: "70107", name: "Gopikrishnan S", room: "CB-G05-C" },
    { id: "70110", name: "Jonnadula Harikiran", room: "CB-103-F" },
    { id: "70112", name: "Lakshmi Sowjanya Pali", room: "AB-2-125-C" },
    { id: "70114", name: "Usha Seshadri", room: "AB-1-410" },
    { id: "70116", name: "R Sinuvasan", room: "AB-2-124-N" },
    { id: "70118", name: "Shalini", room: "AB-2-320-D" },
    { id: "70119", name: "Selvakumar Karuthapandi", room: "AB-2-125-G" },
    { id: "70123", name: "Prabha Selvaraj", room: "CB-415-H" },
    { id: "70125", name: "Sandipan Maiti", room: "AB-2-G02-C" },
    { id: "70127", name: "Tufan Ghosh", room: "AB-2-125-D" },
    { id: "70128", name: "Neha Gupta", room: "AB-1-328-G" },
    { id: "70130", name: "Nandam Ashok", room: "AB-2-125-B" },
    { id: "70137", name: "Chalasani Rajesh", room: "AB-1-229-C" },
    { id: "70140", name: "Ganesh Reddy Karri", room: "CB-221" },
    { id: "70145", name: "Lisna PC", room: "AB-2-225-L" },
    { id: "70151", name: "Kumar Debasis", room: "CB-223" },
    { id: "70153", name: "Chandan Kumar Thakur", room: "AB-2-320-F" },
    { id: "70155", name: "Chandan Kumar Pandey", room: "AB-1-422-C" },
    { id: "70159", name: "Sabeel M Basheer", room: "AB-2-G24-F" },
    { id: "70161", name: "Rohit Lorenzo", room: "AB-1-158" },
    { id: "70163", name: "Bappadittya Roy", room: "AB-1-313-E" },
    { id: "70164", name: "Agam Das Goswami", room: "AB-1-155" },
    { id: "70167", name: "Somya Ranjan Sahoo", room: "CB-407-H" },
    { id: "70176", name: "Soumyakanta Prusty", room: "AB-2-125-I" },
    { id: "70178", name: "Lakhan Dev Sharma", room: "AB-1-154" },
    { id: "70179", name: "Rajeev Sharma", room: "AB-1-310-E" },
    { id: "70180", name: "Gurumurthy Komanapalli", room: "AB-1-329-E" },
    { id: "70182", name: "Suseela Vappangi", room: "AB-1-310-D" },
    { id: "70183", name: "Subhasish Mahapatra", room: "AB-1-326-D" },
    { id: "70186", name: "Peeyush Singh", room: "AB-2-307-A" },
    { id: "70191", name: "Pratik Premadarshi Ray", room: "AB-2-307-I" },
    { id: "70192", name: "Yada Nandukumar", room: "AB-2-307-J" },
    { id: "70193", name: "Khairnar Vikas Vishnu", room: "AB-1-329-H" },
    { id: "70196", name: "Chandu DS", room: "AB-1-151" },
    { id: "70197", name: "Prashanth Maroju", room: "AB-2-325-A" },
    { id: "70198", name: "Manisha Maity", room: "AB-2-307-F" },
    { id: "70202", name: "Vikash Kumar Singh", room: "AB-1-G36" },
    { id: "70211", name: "Nadiminti Nagamani", room: "AB-2-325-B" },
    { id: "70276", name: "Senthil Murugan", room: null },
    { id: "70277", name: "Lalitha Kumari P", room: "CB-407-J" },
    { id: "70279", name: "Karthika Natarajan", room: "CB-426-B" },
    { id: "70280", name: "Sheela jayachandran", room: "CB-407-I" },
    { id: "70281", name: "Udit Narayana Kar", room: "CB-426-E" },
    { id: "70282", name: "P. Kuppusamy", room: "CB-103-A" },
    { id: "70284", name: "V. Raja", room: "AB-2-G24-H" },
    { id: "70285", name: "Aswathy R K", room: "CB-312" },
    { id: "70292", name: "Raghavendra", room: "AB-1-410" },
    { id: "70294", name: "Monali Bordoloi", room: "CB-407-F" },
    { id: "70296", name: "Manomita Chakraborty", room: "CB-407-G" },
    { name: "Killi Durga Bhavani", room: "CB628" }
];

// Dark Google Maps theme snippet
const darkMapStyle = [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
    { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9a76" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
    { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] },
    { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1f2835" }] },
    { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#f3d19c" }] },
    { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2f3948" }] },
    { featureType: "transit.station", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
    { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
    { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#17263c" }] }
];

// =====================================
// PART 4: MAP SYSTEM
// =====================================
function initMap() {
    const campusCenter = LOCATIONS["CB"];

    const campusBounds = {
        north: campusCenter.lat + 0.045,
        south: campusCenter.lat - 0.045,
        east: campusCenter.lng + 0.047,
        west: campusCenter.lng - 0.047,
    };

    map = new google.maps.Map(document.getElementById("map"), {
        center: campusCenter,
        zoom: 16,
        styles: darkMapStyle,
        disableDefaultUI: true,
        zoomControl: true,
        restriction: {
            latLngBounds: campusBounds,
            strictBounds: false,
        },
    });

    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer({
        map: map,
        polylineOptions: { strokeColor: "#00D1FF", strokeWeight: 6, strokeOpacity: 0.8 }
    });

    document.getElementById("start-nav-btn").addEventListener("click", handleStartNavigation);

    // Legacy get-started-btn removed. Function startNavigation() is now mapped to onclick in index.html
    window.startNavigation = function () {
        if (!userLocation) {
            document.getElementById("location-modal").classList.remove("hidden");
            return;
        }
        proceedToNavigation();
    };

    window.proceedToNavigation = function () {
        document.getElementById("location-modal").classList.add("hidden");
        document.getElementById("start-screen").classList.add("hidden");
        document.getElementById("search-container").classList.remove("hidden");
        document.getElementById("bottom-card").classList.remove("hidden");
    };

    window.requestLocationRetry = function () {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function (position) {
                    userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    };
                    if (!geoWatchId) startLocationTracking();
                    proceedToNavigation();
                },
                function (error) {
                    alert("Location is blocked! Please enable location tracking in your browser settings to continue.");
                    document.getElementById("location-modal").classList.add("hidden");
                },
                { enableHighAccuracy: true }
            );
        } else {
            alert("Your browser does not support Geolocation.");
        }
    };

    // Indoor Listenerss
    document.getElementById("indoor-next-btn").addEventListener("click", showNextStep);
    document.getElementById("indoor-prev-btn").addEventListener("click", showPrevStep);
    document.getElementById("indoor-repeat-btn").addEventListener("click", function () { 
        let stepObj = indoorStepsData[currentIndoorStepIndex];
        speak(typeof stepObj === "string" ? stepObj : stepObj.text); 
    });
    document.getElementById("indoor-close-btn").addEventListener("click", exitIndoorNavigation);

    setupSearchSystem();
    startLocationTracking(); // Trigger automatically on load tracking
}

window.initMap = initMap;

// =====================================
// PART 3: SEARCH SYSTEM
// =====================================
function parseRoomToLocation(roomStr) {
    if (!roomStr) return null;
    let up = roomStr.toUpperCase().replace(/\s+/g, '');
    let block = null;
    if (up.startsWith("CB")) block = "CB";
    else if (up.startsWith("AB-1") || up.startsWith("AB1")) block = "AB1";
    else if (up.startsWith("AB-2") || up.startsWith("AB2")) block = "AB2";
    else return null;

    let rNum = up.replace(/[^G0-9]/g, "");
    return { name: roomStr.toUpperCase(), block: block, room: rNum || roomStr };
}

function setupSearchSystem() {
    const inputEl = document.getElementById("destination-input");
    const dropdown = document.getElementById("suggestions-dropdown");
    const statusText = document.getElementById("status-text");

    inputEl.addEventListener("input", function (e) {
        selectedDestinationCoordinates = null;
        selectedLocationItem = null;
        dropdown.innerHTML = "";

        const query = e.target.value.toLowerCase().trim();

        if (!query) {
            dropdown.classList.add("hidden");
            return;
        }

        // 1. Check for exact direct room mappings
        let directRoom = parseRoomToLocation(query);
        let blockMatches = [];
        if (directRoom) blockMatches.push(directRoom);

        // 2. Filter FACULTY_DATA dynamically
        const facultyResults = FACULTY_DATA.filter(function (item) {
            return item.name.toLowerCase().includes(query) ||
                (item.room && item.room.toLowerCase().replace(/[^a-z0-9]/g, '').includes(query.replace(/[^a-z0-9]/g, '')));
        }).map(f => {
            let loc = parseRoomToLocation(f.room);
            return {
                name: f.name + (f.room ? " (" + f.room + ")" : ""),
                block: loc ? loc.block : "Unknown",
                room: loc ? loc.room : null
            };
        });

        // 3. Filter statically allocated raw strings
        const generalResults = SEARCH_DATA.filter(function (item) {
            return item.name.toLowerCase().includes(query) ||
                item.block.toLowerCase().includes(query);
        });

        let allResults = [...blockMatches, ...facultyResults, ...generalResults];

        // Ensure uniqueness and slice directly to top 5
        let uniqueNames = new Set();
        let results = [];
        for (let res of allResults) {
            if (!uniqueNames.has(res.name) && res.block !== "Unknown") {
                uniqueNames.add(res.name);
                results.push(res);
            }
            if (results.length === 5) break;
        }

        if (results.length > 0) {
            dropdown.classList.remove("hidden");
            results.forEach(function (item) {
                const el = document.createElement("div");
                el.className = "suggestion-item";
                el.innerHTML = "<strong>" + item.name + "</strong> <span style='color:#A0AAB5; font-size:13px'>→ " + item.block + "</span>";

                el.addEventListener("click", function () {
                    inputEl.value = item.name;
                    selectedLocationItem = item;
                    selectedDestinationCoordinates = LOCATIONS[item.block];
                    statusText.innerText = `Location locked. Ready to navigate to ${item.name}.`;
                    dropdown.classList.add("hidden");
                });

                dropdown.appendChild(el);
            });
        } else {
            dropdown.classList.remove("hidden");
            dropdown.innerHTML = "<div class='suggestion-item' style='color:#ef4444'>Faculty not found</div>";
        }
    });
}

function startLocationTracking() {
    if (navigator.geolocation) {
        geoWatchId = navigator.geolocation.watchPosition(
            function (position) {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };

                let heading = position.coords.heading || 0;

                if (!userMarker) {
                    userMarker = new google.maps.Marker({
                        position: userLocation, map: map, title: "You are here",
                        icon: {
                            path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
                            scale: 6,
                            fillColor: "#3b82f6",
                            fillOpacity: 1,
                            strokeColor: "#ffffff",
                            strokeWeight: 2,
                            rotation: heading
                        },
                    });
                    map.setCenter(userLocation);
                    document.getElementById("status-text").innerText = "Search for a classroom or professor";
                    document.getElementById("start-nav-btn").disabled = false;
                } else {
                    userMarker.setPosition(userLocation);
                    let icon = userMarker.getIcon();
                    icon.rotation = heading;
                    userMarker.setIcon(icon);
                }
            },
            function (error) {
                if (!userMarker) {
                    document.getElementById("status-text").innerText = "GPS Error";
                    console.warn("Geolocation Blocked:", error.message);
                }
            },
            { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
        );
    }
}

// =====================================
// PART 5: ARRIVAL DETECTION
// =====================================
function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const p1 = lat1 * Math.PI / 180;
    const p2 = lat2 * Math.PI / 180;
    const dp = (lat2 - lat1) * Math.PI / 180;
    const dl = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

function handleStartNavigation() {
    const statusText = document.getElementById("status-text");
    const navBtn = document.getElementById("start-nav-btn");

    if (!selectedDestinationCoordinates || !selectedLocationItem) {
        statusText.innerText = "Location not available inside campus";
        return;
    }

    if (!userLocation) return;

    // Check Distance exclusively when required
    const distanceToTarget = calculateDistanceMeters(
        userLocation.lat, userLocation.lng,
        selectedDestinationCoordinates.lat, selectedDestinationCoordinates.lng
    );

    const blockStr = selectedLocationItem.block;

    // Haversine threshold check explicitly
    if (distanceToTarget <= 50 && blockStr === "CB") {
        document.getElementById("loading-screen").classList.remove("hidden");
        setTimeout(() => {
            document.getElementById("loading-screen").classList.add("hidden");
            switchToIndoorMode(selectedLocationItem.room, "AB2");
        }, 1200);
        return;
    }

    if (isFetchingRoute) return;
    isFetchingRoute = true;
    navBtn.disabled = true;
    statusText.innerText = "Routing exterior boundaries...";

    const request = {
        origin: userLocation,
        destination: selectedDestinationCoordinates,
        travelMode: google.maps.TravelMode.WALKING
    };

    directionsService.route(request, function (result, status) {
        isFetchingRoute = false;
        navBtn.disabled = false;

        if (status === google.maps.DirectionsStatus.OK) {
            isNavigatingMode = true;
            directionsRenderer.setDirections(result);
            statusText.innerText = `Navigation Mode (${result.routes[0].legs[0].distance.text})`;

            // Build Universal Step Tracker Data
            let stepsArr = result.routes[0].legs[0].steps;
            let outdoorSteps = stepsArr.map(s => {
                let temp = document.createElement('div');
                temp.innerHTML = s.instructions;
                return {
                    text: temp.textContent || temp.innerText || "",
                    lat: s.start_location.lat(),
                    lng: s.start_location.lng()
                };
            });

            // Add Indoor Steps to the end
            let indoorStepsText = generateSteps(selectedLocationItem.room, "AB2");
            let indoorSteps = indoorStepsText.map(s => ({
                text: s,
                lat: selectedDestinationCoordinates.lat,
                lng: selectedDestinationCoordinates.lng
            }));
            
            indoorStepsData = [...outdoorSteps, ...indoorSteps];

            document.querySelector('.bottom-card').classList.add('hidden');
            document.querySelector('.search-container').classList.add('hidden');
            document.getElementById('indoor-container').classList.remove('hidden');

            currentIndoorStepIndex = 0;
            showStep(currentIndoorStepIndex);

        } else {
            statusText.innerText = "API Error computing outside boundary constraints.";
        }
    });
}

// =====================================
// PART 6: INDOOR SYSTEM SWITCHING
// =====================================
window.switchToIndoorMode = switchToIndoorMode; // Exported safely

function switchToIndoorMode(targetRoom, entryZone) {
    document.querySelector('.search-container').classList.add('hidden');
    document.querySelector('.bottom-card').classList.add('hidden');
    document.getElementById('indoor-container').classList.remove('hidden');

    let stepsText = generateSteps(targetRoom, entryZone);
    let targetLoc = selectedDestinationCoordinates || LOCATIONS["CB"];
    indoorStepsData = stepsText.map(s => ({
        text: s,
        lat: targetLoc.lat,
        lng: targetLoc.lng
    }));
    currentIndoorStepIndex = 0;

    showStep(currentIndoorStepIndex);
}

// =====================================
// PART 7 & 8: HUMAN STEP GENERATOR ENGINE
// =====================================
function getFloor(room) {
    let roomStr = String(room).toUpperCase();
    roomStr = roomStr.replace(/[^G0-9]/g, "");

    let firstChar = roomStr.charAt(0);
    if (firstChar === "1") return "1st";
    if (firstChar === "2") return "2nd";
    if (firstChar === "3") return "3rd";
    if (firstChar === "4") return "4th";
    if (firstChar === "5") return "5th";
    if (firstChar === "6") return "6th";
    return "Ground";
}

function getRoomPosition(roomNum, floorText, entry) {
    const cbRanges = {
        "Ground": { side1: [1, 8], side2: [9, 20] },
        "1st": { side1: [101, 107], side2: [108, 123] },
        "2nd": { side1: [201, 211], side2: [212, 231] },
        "3rd": { side1: [301, 309], side2: [310, 327] },
        "4th": { side1: [401, 414], side2: [415, 433] },
        "5th": { side1: [501, 509], side2: [510, 527] },
        "6th": { side1: [601, 610], side2: [611, 630] }
    };

    let ranges = cbRanges[floorText];
    if (!ranges) return "MIDDLE";

    let sideRange;
    let isSide1 = false;

    if (roomNum >= ranges.side1[0] && roomNum <= ranges.side1[1]) {
        sideRange = ranges.side1;
        isSide1 = true;
    } else if (roomNum >= ranges.side2[0] && roomNum <= ranges.side2[1]) {
        sideRange = ranges.side2;
        isSide1 = false;
    } else {
        return "MIDDLE";
    }

    let totalRooms = sideRange[1] - sideRange[0] + 1;
    let rank = roomNum - sideRange[0];

    let lowestIsNearEntry = false;
    if (entry === "AB2" && isSide1) lowestIsNearEntry = true;
    if (entry === "AB1" && !isSide1) lowestIsNearEntry = true;

    let distance = lowestIsNearEntry ? rank : (totalRooms - 1) - rank;
    let third = totalRooms / 3;

    if (distance < third) return "START";
    if (distance < 2 * third) return "MIDDLE";
    return "END";
}

function generateSteps(room, entry) {
    if (!room) return ["You are in the Central Block."];

    let floorText = getFloor(room);
    let cleanRoom = String(room).toUpperCase().replace(/[^G0-9]/g, "");
    let roomNum = parseInt(cleanRoom.replace(/[^0-9]/g, ""), 10);

    let position = getRoomPosition(roomNum, floorText, entry);
    let side = (entry === "AB1") ? "left" : "right";
    let steps = [];

    // 1. Entry
    steps.push("You are at the entrance.");

    let corridorStep = "";
    let finalRoomStep = "";

    if (position === "START") {
        corridorStep = "Now, walk a little ahead and check rooms on both sides.";
        finalRoomStep = `You'll find Room ${cleanRoom} near the beginning.`;
    } else if (position === "MIDDLE") {
        corridorStep = "Now, walk straight for some distance and check rooms on both sides.";
        finalRoomStep = `You'll find Room ${cleanRoom} somewhere in the middle.`;
    } else {
        corridorStep = "Now, walk straight till the end and check rooms on both sides.";
        finalRoomStep = `You'll find Room ${cleanRoom} near the corner.`;
    }

    if (floorText === "Ground") {
        steps.push("You are already on the Ground floor.");
        steps.push(corridorStep);
        steps.push(finalRoomStep);
        return steps;
    }

    // 2. Stair decision (combined + nearest short path fallback)
    steps.push(`Walk a few steps. On your ${side}, you'll see a staircase and lift. Use that or the next one.`);

    // 3. Floor movement
    steps.push(`Go up to the ${floorText} floor.`);

    // 4. Corridor movement (combined step)
    steps.push(corridorStep);

    // 5. Final room (Position-Aware)
    steps.push(finalRoomStep);

    return steps;
}

// =====================================
// PART 9: STEP UI LOGIC
// =====================================
function showStep(index) {
    const textNode = document.getElementById("indoor-instruction");
    const numNode = document.getElementById("indoor-step-num");
    const totalNode = document.getElementById("indoor-step-total");
    const nextBtnNode = document.getElementById("indoor-next-btn");
    const prevBtnNode = document.getElementById("indoor-prev-btn");

    totalNode.innerText = indoorStepsData.length;

    if (index >= indoorStepsData.length) {
        textNode.classList.add("fade-out");
        setTimeout(() => {
            textNode.innerText = "You’ve arrived 🎉";
            numNode.innerText = "✔";
            nextBtnNode.disabled = true;
            document.getElementById("progress-bar").style.width = "100%";
            textNode.classList.remove("fade-out");
            document.getElementById("indoor-step-container").scrollIntoView({ behavior: 'smooth' });
            speak("You have arrived");
        }, 200);
        return;
    }

    let stepObj = indoorStepsData[index];
    let instructionString = typeof stepObj === "string" ? stepObj : stepObj.text;

    if (typeof stepObj === "object" && stepObj.lat && stepObj.lng) {
        let pos = { lat: stepObj.lat, lng: stepObj.lng };
        map.panTo(pos);
        if (!navMarker) {
            navMarker = new google.maps.Marker({
                position: pos,
                map: map,
                title: "Navigation Marker",
                icon: {
                    path: google.maps.SymbolPath.CIRCLE,
                    scale: 8,
                    fillColor: "#ffffff",
                    fillOpacity: 1,
                    strokeColor: "#000000",
                    strokeWeight: 2,
                },
                zIndex: 999
            });
        } else {
            navMarker.setPosition(pos);
        }
    }

    textNode.classList.add("fade-out");
    setTimeout(() => {
        numNode.innerText = (index + 1);
        textNode.innerText = instructionString;
        document.getElementById("progress-bar").style.width = ((index + 1) / indoorStepsData.length) * 100 + "%";
        textNode.classList.remove("fade-out");

        prevBtnNode.disabled = (index === 0);
        nextBtnNode.disabled = false;

        document.getElementById("indoor-step-container").scrollIntoView({ behavior: 'smooth' });
        speak(instructionString);
    }, 200);
}

function showNextStep() {
    if (currentIndoorStepIndex < indoorStepsData.length) {
        currentIndoorStepIndex++;
        showStep(currentIndoorStepIndex);
    }
}

function showPrevStep() {
    if (currentIndoorStepIndex > 0) {
        currentIndoorStepIndex--;
        showStep(currentIndoorStepIndex);
    }
}

function exitIndoorNavigation() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.getElementById('indoor-container').classList.add('hidden');
    document.getElementById('indoor-next-btn').classList.remove('hidden');
    document.querySelector('.search-container').classList.remove('hidden');
    document.querySelector('.bottom-card').classList.remove('hidden');

    document.getElementById("destination-input").value = "";
    document.getElementById("status-text").innerText = "Search for a classroom or professor";
    selectedLocationItem = null;
    selectedDestinationCoordinates = null;
    
    if (navMarker) {
        navMarker.setMap(null);
        navMarker = null;
    }
    
    isNavigatingMode = false;
    directionsRenderer.setDirections({ routes: [] });
}

// =====================================
// PART 10: VOICE SYSTEM NATIVE
// =====================================
function speak(textString) {
    if (!('speechSynthesis' in window)) return;

    // Stop previous speech before new one
    window.speechSynthesis.cancel();

    // Break long text into small sentences for natural pauses
    let sentences = textString.match(/[^.!?]+[.!?]+/g) || [textString];

    sentences.forEach((sentence) => {
        let utterance = new SpeechSynthesisUtterance(sentence.trim());

        // Tune voice: rate -> 0.9 to 1 | pitch -> 1 to 1.1
        utterance.rate = 0.95;
        utterance.pitch = 1.05;

        // Auto queued adding smooth natural pauses between iterations
        window.speechSynthesis.speak(utterance);
    });
}
