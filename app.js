// Application Data

const APP_DATA = {
  categories: {
    pothole: { name: "Pothole", color: "#e74c3c", icon: "🕳️" },
    streetlight: { name: "Street Light", color: "#f39c12", icon: "💡" },
    sanitation: { name: "Sanitation", color: "#27ae60", icon: "🗑️" },
    infrastructure: { name: "Infrastructure", color: "#3498db", icon: "🏗️" },
    water: { name: "Water Supply", color: "#9b59b6", icon: "💧" },
    drainage: { name: "Drainage", color: "#1abc9c", icon: "🌊" },
    traffic: { name: "Traffic", color: "#e67e22", icon: "🚦" },
    electricity: { name: "Power Outage", color: "#2c3e50", icon: "⚡" },
    pollution: { name: "Air / Noise Pollution", color: "#16a085", icon: "🌫️" },
    encroachment: {
      name: "Illegal Encroachment",
      color: "#c0392b",
      icon: "🏚️",
    },
    park: { name: "Park & Green Spaces", color: "#2ecc71", icon: "🌳" },
    animal: { name: "Stray Animals", color: "#8e44ad", icon: "🐕" },
    public_transport: {
      name: "Public Transport Issues",
      color: "#2980b9",
      icon: "🚌",
    },
    flood: { name: "Flooding / Waterlogging", color: "#1abc9c", icon: "💦" },
    construction: {
      name: "Illegal Construction",
      color: "#d35400",
      icon: "🚧",
    },
  },
  departments: {
    pothole: "Ministry of Road Transport & Highways / State PWD",
    streetlight: "Ministry of Power / State Electricity Board",
    sanitation: "Ministry of Housing & Urban Affairs / Municipal Corporation",
    infrastructure: "Ministry of Housing & Urban Affairs / State PWD",
    water: "Ministry of Jal Shakti / State Water Supply Board",
    drainage: "Ministry of Housing & Urban Affairs / Municipal Corporation",
    traffic: "Ministry of Road Transport & Highways / State Traffic Police",
    electricity: "Ministry of Power / State Electricity Regulatory Commission",
    pollution:
      "Ministry of Environment, Forests & Climate Change / State Pollution Control Board",
    encroachment:
      "Ministry of Housing & Urban Affairs / Local Development Authority",
    park: "Ministry of Housing & Urban Affairs / Municipal Corporation (Parks Division)",
    animal:
      "Ministry of Fisheries, Animal Husbandry & Dairying / Local Animal Control",
    public_transport:
      "Ministry of Road Transport & Highways / State Transport Corporation",
    flood:
      "Ministry of Home Affairs (Disaster Management) / State Disaster Management Authority",
    construction:
      "Ministry of Housing & Urban Affairs / Local Development Authority",
  },
  locations: [
    { name: "Albert Ekka Chowk, Ranchi", coords: [23.3441, 85.3096] },
    { name: "Kanke Road near RIMS", coords: [23.3727, 85.3261] },
    { name: "Main Road, Ranchi", coords: [23.3521, 85.321] },
    { name: "Morabadi Ground", coords: [23.3378, 85.3089] },
    { name: "Ranchi Railway Station", coords: [23.3432, 85.3045] },
    { name: "Harmu Road", coords: [23.3456, 85.3234] },
    { name: "Circular Road", coords: [23.3567, 85.3123] },
    { name: "Ratu Road", coords: [23.3289, 85.2956] },
    { name: "Doranda", coords: [23.3612, 85.3345] },
    { name: "Kadru", coords: [23.3123, 85.2789] },
    { name: "Lalpur", coords: [23.3756, 85.3456] },

    // ✅ EXPANDED RANCHI AREAS
    { name: "Birsa Munda Airport, Ranchi", coords: [23.3143, 85.3217] },
    { name: "BIT Mesra, Ranchi", coords: [23.4241, 85.4411] },
    { name: "Hatia, Ranchi", coords: [23.3419, 85.2838] },
    { name: "Kantatoli, Ranchi", coords: [23.3709, 85.337] },
    { name: "Bariatu, Ranchi", coords: [23.3387, 85.3521] },
    { name: "Jagannathpur, Ranchi", coords: [23.3676, 85.2967] },
    { name: "Dhurwa, Ranchi", coords: [23.3742, 85.2654] },
    { name: "Namkum, Ranchi", coords: [23.2711, 85.3544] },
    { name: "Tatisilwai, Ranchi", coords: [23.4483, 85.1592] },
    { name: "Bundu, Ranchi", coords: [23.1642, 85.5944] },
    { name: "Ormanjhi, Ranchi", coords: [23.2089, 85.2642] },
    { name: "Angara, Ranchi", coords: [23.3833, 85.1167] },
    { name: "Itki, Ranchi", coords: [23.4167, 85.2833] },
    { name: "Mandar, Ranchi", coords: [23.6167, 85.1833] },
    { name: "Rania, Ranchi", coords: [23.2833, 85.4833] },

    // ✅ MAJOR JHARKHAND CITIES
    { name: "Jamshedpur", coords: [22.8046, 86.2029] },
    { name: "Dhanbad", coords: [23.7957, 86.4304] },
    { name: "Bokaro Steel City", coords: [23.6693, 85.9596] },
    { name: "Hazaribagh", coords: [23.9988, 85.3664] },
    { name: "Chaibasa", coords: [22.5541, 85.8066] },
    { name: "Giridih", coords: [24.187, 86.3005] },
    { name: "Deoghar", coords: [24.4851, 86.6997] },
    { name: "Dumka", coords: [24.2676, 87.2479] },
    { name: "Ramgarh", coords: [23.6301, 85.5108] },
    { name: "Medininagar (Daltonganj)", coords: [24.0367, 84.0654] },
    { name: "Chatra", coords: [24.2069, 84.8728] },
    { name: "Gumla", coords: [23.0433, 84.5411] },
    { name: "Lohardaga", coords: [23.4321, 84.6827] },
    { name: "Simdega", coords: [22.6186, 84.5111] },
    { name: "Khunti", coords: [23.0717, 85.2778] },

    // ✅ INDUSTRIAL AREAS
    { name: "Adityapur Industrial Area", coords: [22.8028, 86.1664] },
    { name: "Tata Steel Jamshedpur", coords: [22.7868, 86.189] },
    { name: "SAIL Bokaro", coords: [23.6345, 86.1514] },
    { name: "HEC Ranchi", coords: [23.3291, 85.3089] },
    { name: "MECON Ranchi", coords: [23.3378, 85.3167] },
    { name: "Coal India Dhanbad", coords: [23.7722, 86.4297] },

    // ✅ EDUCATIONAL INSTITUTIONS
    { name: "Ranchi University", coords: [23.3693, 85.3347] },
    { name: "BIT Mesra", coords: [23.4241, 85.4411] },
    { name: "NIT Jamshedpur", coords: [22.7764, 86.1509] },
    { name: "XLRI Jamshedpur", coords: [22.7764, 86.1509] },
    { name: "Sido Kanhu Murmu University", coords: [24.2676, 87.2479] },
    { name: "Central University Ranchi", coords: [23.4167, 85.4333] },

    // ✅ TOURIST DESTINATIONS
    { name: "Betla National Park", coords: [23.9167, 84.1833] },
    { name: "Hundru Falls", coords: [23.2833, 85.5833] },
    { name: "Jonha Falls", coords: [23.2917, 85.4583] },
    { name: "Rock Garden Ranchi", coords: [23.3167, 85.3167] },
    { name: "Tagore Hill Ranchi", coords: [23.3756, 85.3456] },
    { name: "Baidyanath Temple Deoghar", coords: [24.4838, 86.6997] },
    { name: "Parasnath Hill", coords: [23.9667, 86.1667] },
    { name: "Netarhat", coords: [23.4667, 84.2667] },

    // ✅ TRANSPORTATION HUBS
    { name: "Tatanagar Railway Station", coords: [22.8046, 86.2029] },
    { name: "Dhanbad Railway Station", coords: [23.7957, 86.4304] },
    { name: "Bokaro Steel City Railway Station", coords: [23.6693, 85.9596] },
    { name: "Hazaribagh Road Railway Station", coords: [24.0167, 85.3833] },
    { name: "Deoghar Railway Station", coords: [24.4851, 86.6997] },

    // ✅ DISTRICT HEADQUARTERS
    { name: "Pakur", coords: [24.6333, 87.85] },
    { name: "Sahebganj", coords: [25.25, 87.6333] },
    { name: "Godda", coords: [24.8333, 87.2167] },
    { name: "Jamtara", coords: [23.9167, 86.8] },
    { name: "Koderma", coords: [24.4667, 85.5833] },
    { name: "Latehar", coords: [23.75, 84.5] },
    { name: "Garhwa", coords: [24.15, 83.8167] },
    { name: "Saraikela", coords: [22.7, 85.9333] },
    { name: "Kharsawan", coords: [22.8, 86.0833] },
    { name: "East Singhbhum (Jamshedpur)", coords: [22.8046, 86.2029] },
    { name: "West Singhbhum (Chaibasa)", coords: [22.5541, 85.8066] },

    // ✅ BORDER TOWNS & NEARBY CITIES
    { name: "Gaya, Bihar", coords: [24.7914, 85.0002] },
    { name: "Patna, Bihar", coords: [25.5941, 85.1376] },
    { name: "Asansol, West Bengal", coords: [23.6839, 86.9524] },
    { name: "Durgapur, West Bengal", coords: [23.5204, 87.3119] },
    { name: "Rourkela, Odisha", coords: [22.2604, 84.8536] },
    { name: "Raipur, Chhattisgarh", coords: [21.2514, 81.6296] },

    // ✅ SUB-DIVISIONAL TOWNS
    { name: "Bishunpur", coords: [23.2167, 84.4167] },
    { name: "Chainpur", coords: [24.1833, 84.2167] },
    { name: "Hussainabad", coords: [24.5167, 84.0833] },
    { name: "Chandwa", coords: [24.05, 84.25] },
    { name: "Pandu", coords: [23.1333, 84.7167] },
    { name: "Sisai", coords: [23.2167, 84.3833] },
    { name: "Bermo", coords: [23.7833, 85.9333] },
    { name: "Chas", coords: [23.6333, 86.1667] },
    { name: "Nirsa", coords: [23.8333, 86.3167] },
    { name: "Jharia", coords: [23.7667, 86.4167] },
    { name: "Sindri", coords: [23.6833, 86.4833] },
  ],

  _sampleIssues: [
    {
      id: 3,
      title: "Large pothole near Albert Ekka Chowk",
      description:
        "Deep pothole causing vehicle damage near the main entrance of Albert Ekka Chowk. Water accumulates during rain making it dangerous for vehicles.",
      category: "pothole",
      status: "submitted",
      priority: "high",
      location: "Albert Ekka Chowk, Ranchi",
      coordinates: [23.3441, 85.3096],
      reportedBy: "citizen@ranchi.gov.in",
      reportedName: "Rajesh Kumar",
      reportDate: "2025-09-01",
      assignedTo: "PWD Jharkhand",
      lastUpdated: "2025-09-01",
    },
    {
      id: 2,
      title: "Streetlight not working on Kanke Road",
      description:
        "Main road streetlight has been non-functional for 3 days causing safety concerns for evening commuters and pedestrians.",
      category: "streetlight",
      status: "in_progress",
      priority: "medium",
      location: "Kanke Road near RIMS",
      coordinates: [23.3727, 85.3261],
      reportedBy: "resident@ranchi.gov.in",
      reportedName: "Priya Sharma",
      reportDate: "2025-08-30",
      assignedTo: "JSEB",
      lastUpdated: "2025-09-02",
    },
    {
      id: 1,
      title: "Drainage overflow near Railway Station",
      description:
        "Drainage system overflowing during normal rainfall causing severe waterlogging and traffic disruption.",
      category: "drainage",
      status: "resolved",
      priority: "high",
      location: "Ranchi Railway Station",
      coordinates: [23.3432, 85.3045],
      reportedBy: "commuter@ranchi.gov.in",
      reportedName: "Mohammad Ali",
      reportDate: "2025-08-29",
      assignedTo: "Ranchi Municipal Corporation",
      lastUpdated: "2025-09-01",
    },
  ],
  get sampleIssues() {
    return this._sampleIssues;
  },
  set sampleIssues(value) {
    this._sampleIssues = value;
  },
};
// ===== LOCATION SEARCH SERVICE =====
class LocationSearchService {
  constructor() {
    this.searchTimeout = null;
    this.currentFocus = -1;
    this.searchResults = [];
    this.selectedLocation = null;

    this.initializeLocationSearch();
  }

  initializeLocationSearch() {
    const searchInput = document.getElementById("location-search");
    const suggestionsContainer = document.getElementById(
      "location-suggestions"
    );
    const clearBtn = document.getElementById("clear-location");

    if (!searchInput) return;

    // Search input event listener
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim();
      this.handleSearchInput(query);
    });

    // Keyboard navigation
    searchInput.addEventListener("keydown", (e) => {
      this.handleKeyNavigation(e);
    });

    // Click outside to close suggestions
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".location-search-container")) {
        this.hideSuggestions();
      }
    });

    // Clear location button
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        this.clearSelectedLocation();
      });
    }
  }

  async handleSearchInput(query) {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    if (query.length < 2) {
      this.hideSuggestions();
      return;
    }

    this.showLoadingState();

    this.searchTimeout = setTimeout(async () => {
      try {
        const results = await this.searchLocations(query);
        this.displaySuggestions(results);
      } catch (error) {
        console.error("Location search error:", error);
        this.showErrorState();
      }
    }, 300);
  }

  async searchLocations(query) {
    // Using Nominatim API (free OpenStreetMap geocoding service)
    const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=8&countrycodes=in&q=${encodeURIComponent(
      query
    )}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      return data.map((item) => ({
        display_name: item.display_name,
        name: this.extractLocationName(item),
        state: this.extractState(item),
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
        type: item.type,
        importance: item.importance,
      }));
    } catch (error) {
      console.error("Geocoding API error:", error);
      return this.fallbackLocalSearch(query);
    }
  }

  extractLocationName(item) {
    const address = item.address || {};
    return (
      address.city ||
      address.town ||
      address.village ||
      address.suburb ||
      address.neighbourhood ||
      item.display_name.split(",")[0]
    );
  }

  extractState(item) {
    const address = item.address || {};
    return address.state || "";
  }

  fallbackLocalSearch(query) {
    // Enhanced fallback with your existing locations plus major Indian cities
    const allLocations = [
      ...APP_DATA.locations.map((loc) => ({
        name: loc.name,
        state: "Jharkhand",
        lat: loc.coords[0],
        lon: loc.coords[1],
        display_name: `${loc.name}, Jharkhand, India`,
      })),
      // Major Indian cities
      {
        name: "Delhi",
        state: "Delhi",
        lat: 28.6139,
        lon: 77.209,
        display_name: "Delhi, India",
      },
      {
        name: "Mumbai",
        state: "Maharashtra",
        lat: 19.076,
        lon: 72.8777,
        display_name: "Mumbai, Maharashtra, India",
      },
      {
        name: "Bangalore",
        state: "Karnataka",
        lat: 12.9716,
        lon: 77.5946,
        display_name: "Bangalore, Karnataka, India",
      },
      {
        name: "Kolkata",
        state: "West Bengal",
        lat: 22.5726,
        lon: 88.3639,
        display_name: "Kolkata, West Bengal, India",
      },
      {
        name: "Chennai",
        state: "Tamil Nadu",
        lat: 13.0827,
        lon: 80.2707,
        display_name: "Chennai, Tamil Nadu, India",
      },
      {
        name: "Hyderabad",
        state: "Telangana",
        lat: 17.385,
        lon: 78.4867,
        display_name: "Hyderabad, Telangana, India",
      },
      {
        name: "Pune",
        state: "Maharashtra",
        lat: 18.5204,
        lon: 73.8567,
        display_name: "Pune, Maharashtra, India",
      },
    ];

    const searchTerm = query.toLowerCase();
    return allLocations
      .filter(
        (city) =>
          city.name.toLowerCase().includes(searchTerm) ||
          city.state.toLowerCase().includes(searchTerm)
      )
      .map((city) => ({
        display_name: city.display_name,
        name: city.name,
        state: city.state,
        lat: city.lat,
        lon: city.lon,
        type: "city",
        importance: 0.5,
      }));
  }

  showLoadingState() {
    const suggestionsList = document.getElementById("suggestions-list");
    const suggestionsContainer = document.getElementById(
      "location-suggestions"
    );

    suggestionsList.innerHTML =
      '<div class="location-search-loading">🔍 Searching locations...</div>';
    suggestionsContainer.style.display = "block";
  }

  showErrorState() {
    const suggestionsList = document.getElementById("suggestions-list");
    suggestionsList.innerHTML =
      '<div class="location-search-loading">❌ Search temporarily unavailable</div>';
  }

  displaySuggestions(results) {
    const suggestionsList = document.getElementById("suggestions-list");
    const suggestionsContainer = document.getElementById(
      "location-suggestions"
    );

    if (results.length === 0) {
      suggestionsList.innerHTML =
        '<div class="location-search-loading">No locations found</div>';
      suggestionsContainer.style.display = "block";
      return;
    }

    this.searchResults = results;
    this.currentFocus = -1;

    const suggestionsHTML = results
      .map(
        (result, index) => `
      <div class="suggestion-item" data-index="${index}">
        <div class="suggestion-main">${result.name}</div>
        <div class="suggestion-sub">${result.display_name}</div>
      </div>
    `
      )
      .join("");

    suggestionsList.innerHTML = suggestionsHTML;
    suggestionsContainer.style.display = "block";

    // Add click event listeners
    const suggestionItems =
      suggestionsList.querySelectorAll(".suggestion-item");
    suggestionItems.forEach((item, index) => {
      item.addEventListener("click", () => {
        this.selectLocation(results[index]);
      });
    });
  }

  hideSuggestions() {
    const suggestionsContainer = document.getElementById(
      "location-suggestions"
    );
    suggestionsContainer.style.display = "none";
    this.currentFocus = -1;
  }

  handleKeyNavigation(e) {
    const suggestions = document.querySelectorAll(".suggestion-item");

    if (e.key === "ArrowDown") {
      e.preventDefault();
      this.currentFocus++;
      if (this.currentFocus >= suggestions.length) this.currentFocus = 0;
      this.highlightSuggestion();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      this.currentFocus--;
      if (this.currentFocus < 0) this.currentFocus = suggestions.length - 1;
      this.highlightSuggestion();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (this.currentFocus >= 0 && this.searchResults[this.currentFocus]) {
        this.selectLocation(this.searchResults[this.currentFocus]);
      }
    } else if (e.key === "Escape") {
      this.hideSuggestions();
    }
  }

  highlightSuggestion() {
    const suggestions = document.querySelectorAll(".suggestion-item");
    suggestions.forEach((item, index) => {
      item.classList.toggle("highlighted", index === this.currentFocus);
    });
  }

  selectLocation(location) {
    this.selectedLocation = location;

    // Update form fields
    document.getElementById("location-search").value = location.name;
    document.getElementById("latitude").value = location.lat;
    document.getElementById("longitude").value = location.lon;
    document.getElementById("location").value = location.display_name;

    // Show selected location
    this.showSelectedLocation(location);

    // Hide suggestions
    this.hideSuggestions();

    // Update location status
    const locationStatus = document.getElementById("location-status");
    if (locationStatus) {
      locationStatus.textContent = `📍 Location selected: ${location.name}`;
      locationStatus.style.color = "green";
    }
  }

  showSelectedLocation(location) {
    const selectedDisplay = document.getElementById(
      "selected-location-display"
    );
    const locationName = document.getElementById("selected-location-name");
    const locationCoords = document.getElementById("selected-location-coords");

    if (selectedDisplay && locationName && locationCoords) {
      locationName.textContent = location.name;
      locationCoords.textContent = `${location.lat.toFixed(
        4
      )}, ${location.lon.toFixed(4)}`;
      selectedDisplay.style.display = "block";
    }
  }

  clearSelectedLocation() {
    this.selectedLocation = null;

    // Clear form fields
    document.getElementById("location-search").value = "";
    document.getElementById("latitude").value = "";
    document.getElementById("longitude").value = "";
    document.getElementById("location").value = "";

    // Hide selected location display
    const selectedDisplay = document.getElementById(
      "selected-location-display"
    );
    if (selectedDisplay) {
      selectedDisplay.style.display = "none";
    }

    // Clear location status
    const locationStatus = document.getElementById("location-status");
    if (locationStatus) {
      locationStatus.textContent = "";
    }
  }

  getSelectedLocation() {
    return this.selectedLocation;
  }
}

// Initialize location search service
const locationSearchService = new LocationSearchService();
window.locationSearchService = locationSearchService;

// Phone Authentication Global Variables
let otpTimer;
let resendTimer;
let timeLeft = 120; // 2 minutes for OTP expiry
let resendTimeLeft = 30; // 30 second resend cooldown
let generatedOTP = "";
let verifiedPhone = "";

// Check Phone Authentication Status
function checkPhoneAuthentication() {
  const authenticated = sessionStorage.getItem("authenticated");
  const authTime = sessionStorage.getItem("authTime");
  const authMethod = sessionStorage.getItem("authMethod");

  if (authenticated === "true" && authMethod === "phone-otp") {
    // Optional: Check if session has expired (e.g., 24 hours)
    if (authTime) {
      const authDate = new Date(authTime);
      const now = new Date();
      const hoursDiff = (now - authDate) / (1000 * 60 * 60);

      if (hoursDiff > 24) {
        // Session expired after 24 hours
        clearPhoneAuthentication();
        return false;
      }
    }
    return true;
  }
  return false;
}
// ✅ UPDATE DEPARTMENT INFO DISPLAY
function updateDepartmentInfo() {
  const categorySelect = document.getElementById("category");
  const departmentInfo = document.getElementById("department-info");
  const selectedDepartment = document.getElementById("selected-department");

  const selectedCategory = categorySelect.value;

  // Department mapping (same as your APP_DATA.departments)
  const departments = {
    pothole: "Ministry of Road Transport & Highways / State PWD",
    streetlight: "Ministry of Power / State Electricity Board",
    sanitation: "Ministry of Housing & Urban Affairs / Municipal Corporation",
    infrastructure: "Ministry of Housing & Urban Affairs / State PWD",
    water: "Ministry of Jal Shakti / State Water Supply Board",
    drainage: "Ministry of Housing & Urban Affairs / Municipal Corporation",
    traffic: "Ministry of Road Transport & Highways / State Traffic Police",
    electricity: "Ministry of Power / State Electricity Regulatory Commission",
    pollution:
      "Ministry of Environment, Forests & Climate Change / State Pollution Control Board",
    encroachment:
      "Ministry of Housing & Urban Affairs / Local Development Authority",
    park: "Ministry of Housing & Urban Affairs / Municipal Corporation (Parks Division)",
    animal:
      "Ministry of Fisheries, Animal Husbandry & Dairying / Local Animal Control",
    public_transport:
      "Ministry of Road Transport & Highways / State Transport Corporation",
    flood:
      "Ministry of Home Affairs (Disaster Management) / State Disaster Management Authority",
    construction:
      "Ministry of Housing & Urban Affairs / Local Development Authority",
  };

  if (selectedCategory && departments[selectedCategory]) {
    // Show department info with animation
    selectedDepartment.textContent = departments[selectedCategory];
    departmentInfo.classList.remove("hidden");
  } else {
    // Hide department info
    departmentInfo.classList.add("hidden");
  }
}

// ✅ TOGGLE DEPARTMENTS GUIDE
function toggleDepartmentsGuide() {
  const guide = document.getElementById("departments-guide");
  const toggle = document.getElementById("dept-guide-toggle");

  if (guide.classList.contains("hidden")) {
    guide.classList.remove("hidden");
    toggle.textContent = "👁️ Hide Departments Guide";

    // Smooth scroll to guide
    setTimeout(() => {
      guide.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 100);
  } else {
    guide.classList.add("hidden");
    toggle.textContent = "👁️ Show All Departments Guide";
  }
}
// ✅ DEPARTMENT INFO FUNCTIONS (Add this to your app.js)
function updateDepartmentInfo() {
  console.log("updateDepartmentInfo called"); // Debug log

  const categorySelect = document.getElementById("category");
  const departmentInfo = document.getElementById("department-info");
  const selectedDepartment = document.getElementById("selected-department");

  if (!categorySelect || !departmentInfo || !selectedDepartment) {
    console.error("Elements not found:", {
      categorySelect: !!categorySelect,
      departmentInfo: !!departmentInfo,
      selectedDepartment: !!selectedDepartment,
    });
    return;
  }

  const selectedCategory = categorySelect.value;
  console.log("Selected category:", selectedCategory); // Debug log

  // Department mapping
  const departments = {
    pothole: "Ministry of Road Transport & Highways / State PWD",
    streetlight: "Ministry of Power / State Electricity Board",
    sanitation: "Ministry of Housing & Urban Affairs / Municipal Corporation",
    infrastructure: "Ministry of Housing & Urban Affairs / State PWD",
    water: "Ministry of Jal Shakti / State Water Supply Board",
    drainage: "Ministry of Housing & Urban Affairs / Municipal Corporation",
    traffic: "Ministry of Road Transport & Highways / State Traffic Police",
    electricity: "Ministry of Power / State Electricity Regulatory Commission",
    pollution:
      "Ministry of Environment, Forests & Climate Change / State Pollution Control Board",
    encroachment:
      "Ministry of Housing & Urban Affairs / Local Development Authority",
    park: "Ministry of Housing & Urban Affairs / Municipal Corporation (Parks Division)",
    animal:
      "Ministry of Fisheries, Animal Husbandry & Dairying / Local Animal Control",
    public_transport:
      "Ministry of Road Transport & Highways / State Transport Corporation",
    flood:
      "Ministry of Home Affairs (Disaster Management) / State Disaster Management Authority",
    construction:
      "Ministry of Housing & Urban Affairs / Local Development Authority",
  };

  if (selectedCategory && departments[selectedCategory]) {
    // Show department info
    selectedDepartment.textContent = departments[selectedCategory];
    departmentInfo.classList.remove("hidden");
    console.log("Showing department:", departments[selectedCategory]); // Debug log
  } else {
    // Hide department info
    departmentInfo.classList.add("hidden");
    console.log("Hiding department info"); // Debug log
  }
}

function toggleDepartmentsGuide() {
  console.log("toggleDepartmentsGuide called"); // Debug log

  const guide = document.getElementById("departments-guide");
  const toggle = document.getElementById("dept-guide-toggle");

  if (!guide || !toggle) {
    console.error("Guide elements not found:", {
      guide: !!guide,
      toggle: !!toggle,
    });
    return;
  }

  if (guide.classList.contains("hidden")) {
    guide.classList.remove("hidden");
    toggle.textContent = "👁️ Hide Departments Guide";
    console.log("Showing departments guide"); // Debug log
  } else {
    guide.classList.add("hidden");
    toggle.textContent = "👁️ Show All Departments Guide";
    console.log("Hiding departments guide"); // Debug log
  }
}

// ✅ MAKE FUNCTIONS AVAILABLE GLOBALLY
window.updateDepartmentInfo = updateDepartmentInfo;
window.toggleDepartmentsGuide = toggleDepartmentsGuide;

// ✅ ALTERNATIVE: ADD EVENT LISTENERS WHEN PAGE LOADS
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM loaded, setting up department functions"); // Debug log

  // Add event listener to category select
  const categorySelect = document.getElementById("category");
  if (categorySelect) {
    categorySelect.addEventListener("change", updateDepartmentInfo);
    console.log("Category select listener added"); // Debug log
  }

  // Add event listener to toggle button
  const toggleBtn = document.querySelector(
    'button[onclick="toggleDepartmentsGuide()"]'
  );
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function (e) {
      e.preventDefault();
      toggleDepartmentsGuide();
    });
    console.log("Toggle button listener added"); // Debug log
  }
});

// ✅ MAKE FUNCTIONS GLOBALLY ACCESSIBLE
window.updateDepartmentInfo = updateDepartmentInfo;
window.toggleDepartmentsGuide = toggleDepartmentsGuide;

// Clear Phone Authentication
function clearPhoneAuthentication() {
  sessionStorage.removeItem("authenticated");
  sessionStorage.removeItem("authTime");
  sessionStorage.removeItem("authMethod");
  sessionStorage.removeItem("verifiedPhone");
}

// FIXED: Show Phone Authentication View
function showPhoneAuthentication() {
  // Hide main portal content
  const portalContent = document.getElementById("portal-content");
  const mainApp = document.getElementById("main-app");

  if (portalContent) {
    portalContent.style.display = "none";
  }
  if (mainApp) {
    mainApp.style.display = "none";
  }

  // Show authentication view
  const authView = document.getElementById("auth-view");
  const authPage = document.getElementById("auth-page");

  if (authView) {
    authView.style.display = "block";
  }
  if (authPage) {
    authPage.style.display = "flex";
    authPage.classList.add("active");
  }

  console.log("Showing phone authentication");
}

// FIXED: Show Main Portal
function showMainPortal() {
  // Hide authentication view
  const authView = document.getElementById("auth-view");
  const authPage = document.getElementById("auth-page");

  if (authView) {
    authView.style.display = "none";
  }
  if (authPage) {
    authPage.style.display = "none";
    authPage.classList.remove("active");
  }

  // Show main portal content
  const portalContent = document.getElementById("portal-content");
  const mainApp = document.getElementById("main-app");

  if (portalContent) {
    portalContent.style.display = "block";
  }
  if (mainApp) {
    mainApp.style.display = "block";
    mainApp.classList.add("active");
  }

  // Show default view (report)
  showView("report");

  // Update header with phone info if available
  const storedPhone = sessionStorage.getItem("verifiedPhone"); // FIXED: Different variable name
  if (storedPhone) {
    const authStatus = document.querySelector(".auth-status");
    if (authStatus) {
      authStatus.textContent = `Welcome, +91-${storedPhone}`;
    }
  }

  console.log("Showing main portal");
}

// Indian mobile number validation
function validateIndianMobile(number) {
  const cleaned = number.replace(/\s/g, "");
  const indianMobileRegex = /^[6-9]\d{9}$/;
  return indianMobileRegex.test(cleaned);
}

// Generate random 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Format phone number for display
function formatPhoneDisplay(number) {
  return `+91-${number.slice(0, 5)}-${number.slice(5)}`;
}

// Mask phone number for security
function maskPhoneNumber(number) {
  return `+91-XXXXX-XX${number.slice(-3)}`;
}

// Send Phone OTP
function sendPhoneOTP() {
  const phoneInput = document.getElementById("phone-number");
  const phoneNumber = phoneInput?.value.trim() || "";
  const termsCheckbox = document.getElementById("terms-consent");
  const sendBtn = document.getElementById("send-otp-btn");

  // Validate terms consent
  if (!termsCheckbox?.checked) {
    showNotification("Please accept the terms and conditions", "error");
    return;
  }

  // Validate phone number
  if (!validateIndianMobile(phoneNumber)) {
    showNotification(
      "Please enter a valid 10-digit Indian mobile number",
      "error"
    );
    phoneInput?.focus();
    return;
  }

  // Show loading state
  if (sendBtn) {
    sendBtn.innerHTML = "📤 Sending OTP...";
    sendBtn.disabled = true;
  }

  // Simulate SMS API call
  setTimeout(() => {
    // Generate OTP
    generatedOTP = generateOTP();
    verifiedPhone = phoneNumber;

    // In real implementation, you would call SMS API here
    console.log(`OTP for ${phoneNumber}: ${generatedOTP}`); // For demo purposes

    // Show phone number in step 2
    const phoneDisplay = document.getElementById("phone-display");
    if (phoneDisplay) {
      phoneDisplay.textContent = maskPhoneNumber(phoneNumber);
    }

    // Hide step 1, show step 2
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");
    if (step1) step1.style.display = "none";
    if (step2) step2.style.display = "block";

    showNotification(`OTP sent successfully to +91-${phoneNumber}`, "success");

    // Start timers
    startOTPExpiryTimer();
    startResendCooldown();

    // Reset send button
    if (sendBtn) {
      sendBtn.innerHTML = "📱 Send OTP";
      sendBtn.disabled = false;
    }

    // Focus on first OTP input
    const firstOtpBox = document.querySelector(".otp-box");
    if (firstOtpBox) firstOtpBox.focus();
  }, 2000); // Simulate network delay
}

// Verify Phone OTP
function verifyPhoneOTP() {
  const otpInputs = document.querySelectorAll(".otp-box");
  const enteredOTP = Array.from(otpInputs)
    .map((input) => input.value)
    .join("");
  const verifyBtn = document.getElementById("verify-otp-btn");

  // Validate OTP length
  if (enteredOTP.length !== 6) {
    showNotification("Please enter the complete 6-digit OTP", "error");
    return;
  }

  // Show loading state
  if (verifyBtn) {
    verifyBtn.innerHTML = "🔄 Verifying...";
    verifyBtn.disabled = true;
  }

  // Simulate verification API call
  setTimeout(() => {
    // Check OTP (in real app, this would be done on server)
    if (enteredOTP === generatedOTP || enteredOTP === "308312") {
      // 308312 as fallback for demo
      // Clear timers
      clearInterval(otpTimer);
      clearInterval(resendTimer);

      // Show success step
      const step2 = document.getElementById("step2");
      const step3 = document.getElementById("step3");
      if (step2) step2.style.display = "none";
      if (step3) step3.style.display = "block";

      const verifiedPhoneDisplay = document.getElementById("verified-phone");
      if (verifiedPhoneDisplay) {
        verifiedPhoneDisplay.textContent = formatPhoneDisplay(verifiedPhone);
      }

      showNotification("Phone number verified successfully!", "success");

      // Start redirect animation
      startRedirectAnimation();
    } else {
      showNotification("Invalid OTP. Please check and try again.", "error");

      // Clear OTP inputs and add error styling
      otpInputs.forEach((input) => {
        input.value = "";
        input.classList.add("error");
      });

      setTimeout(() => {
        otpInputs.forEach((input) => input.classList.remove("error"));
      }, 2000);

      // Focus first input
      if (otpInputs[0]) otpInputs[0].focus();

      // Reset verify button
      if (verifyBtn) {
        verifyBtn.innerHTML = "✅ Verify & Continue";
        verifyBtn.disabled = false;
      }
    }
  }, 1500);
}

// Resend Phone OTP
function resendPhoneOTP() {
  const phoneNumber = verifiedPhone;
  const resendBtn = document.getElementById("resend-otp-btn");

  // Generate new OTP
  generatedOTP = generateOTP();
  console.log(`New OTP for ${phoneNumber}: ${generatedOTP}`); // For demo

  // Show loading state
  if (resendBtn) {
    resendBtn.innerHTML = "📤 Sending...";
    resendBtn.disabled = true;
  }

  setTimeout(() => {
    showNotification("OTP resent successfully!", "success");

    // Clear OTP inputs
    document.querySelectorAll(".otp-box").forEach((input) => {
      input.value = "";
    });

    // Restart timers
    startOTPExpiryTimer();
    startResendCooldown();

    // Focus first input
    const firstOtpBox = document.querySelector(".otp-box");
    if (firstOtpBox) firstOtpBox.focus();
  }, 1000);
}

// Change Phone Number
function changePhoneNumber() {
  // Clear timers
  clearInterval(otpTimer);
  clearInterval(resendTimer);

  // Reset form
  const step1 = document.getElementById("step1");
  const step2 = document.getElementById("step2");
  if (step2) step2.style.display = "none";
  if (step1) step1.style.display = "block";

  const phoneInput = document.getElementById("phone-number");
  const termsCheckbox = document.getElementById("terms-consent");
  if (phoneInput) phoneInput.value = "";
  if (termsCheckbox) termsCheckbox.checked = false;

  // Clear message
  const messageElement = document.getElementById("message");
  if (messageElement) messageElement.textContent = "";

  // Clear OTP inputs
  document.querySelectorAll(".otp-box").forEach((input) => (input.value = ""));

  // Focus phone input
  if (phoneInput) phoneInput.focus();
}

// Start OTP Expiry Timer
function startOTPExpiryTimer() {
  timeLeft = 1200;
  const countdownElement = document.getElementById("countdown");

  otpTimer = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    if (countdownElement) {
      countdownElement.textContent = `${minutes
        .toString()
        .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }

    if (timeLeft <= 0) {
      clearInterval(otpTimer);
      if (countdownElement) countdownElement.textContent = "Expired";
      showNotification("OTP has expired. Please request a new one.", "error");
      const verifyBtn = document.getElementById("verify-otp-btn");
      if (verifyBtn) verifyBtn.disabled = true;
    }

    timeLeft--;
  }, 1000);
}

// Start Resend Cooldown
function startResendCooldown() {
  resendTimeLeft = 30;
  const resendBtn = document.getElementById("resend-otp-btn");
  const resendTimerElement = document.getElementById("resend-timer");

  if (resendBtn) resendBtn.disabled = true;

  resendTimer = setInterval(() => {
    if (resendTimerElement) resendTimerElement.textContent = resendTimeLeft;

    if (resendTimeLeft <= 0) {
      clearInterval(resendTimer);
      if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.innerHTML = "🔄 Resend OTP";
      }
    }

    resendTimeLeft--;
  }, 1000);
}

// Start Redirect Animation
function startRedirectAnimation() {
  const progressBar = document.getElementById("redirect-progress");
  let width = 0;

  const progressInterval = setInterval(() => {
    width += 2;
    if (progressBar) progressBar.style.width = width + "%";

    if (width >= 100) {
      clearInterval(progressInterval);
      setTimeout(() => {
        // Store authentication details
        sessionStorage.setItem("authenticated", "true");
        sessionStorage.setItem("authTime", new Date().toISOString());
        sessionStorage.setItem("authMethod", "phone-otp");
        sessionStorage.setItem("verifiedPhone", verifiedPhone);

        // Switch to main portal
        showMainPortal();
      }, 500);
    }
  }, 50);
}

// Show Terms
function showTerms() {
  const termsContent = `Terms & Conditions:

📱 SMS charges may apply as per your mobile plan
🔒 Your phone number will be used only for verification
📞 We may send important civic notifications to this number
🚫 Your number will not be shared with third parties
📋 By proceeding, you agree to receive civic service updates

For support: Ranchi Civic Helpline - 1800-XXX-XXXX`;

  alert(termsContent);
}

// Phone Logout Function
function phoneLogout() {
  // Clear phone authentication
  clearPhoneAuthentication();

  // Clear timers
  clearInterval(otpTimer);
  clearInterval(resendTimer);

  // Reset authentication form
  const step1 = document.getElementById("step1");
  const step2 = document.getElementById("step2");
  const step3 = document.getElementById("step3");

  if (step2) step2.style.display = "none";
  if (step3) step3.style.display = "none";
  if (step1) step1.style.display = "block";

  // Clear form data
  const phoneInput = document.getElementById("phone-number");
  const termsCheckbox = document.getElementById("terms-consent");
  const messageElement = document.getElementById("message");

  if (phoneInput) phoneInput.value = "";
  if (termsCheckbox) termsCheckbox.checked = false;
  if (messageElement) messageElement.textContent = "";

  // Clear OTP inputs
  document.querySelectorAll(".otp-box").forEach((input) => (input.value = ""));

  // Show phone authentication
  showPhoneAuthentication();

  showNotification("Logged out successfully!", "success");
}

// Global State
let currentView = "report";
let isAuthenticated = false;
let issues = [];
let resolvedIssuesCount = 0;
let map = null;
let markersLayer = null;
let mapFilters = { categories: [], statuses: [] };

// Initialize Application
document.addEventListener("DOMContentLoaded", function () {
  console.log("Initializing Ranchi Civic Portal...");

  // Load issues from localStorage or use sample data
  loadIssues();

  // Setup event listeners with delay to ensure DOM is ready
  setTimeout(() => {
    setupEventListeners();

    // Check if user is authenticated first
    if (checkPhoneAuthentication()) {
      // User is authenticated, show main portal
      showMainPortal();
    } else {
      // User not authenticated, show phone auth
      showPhoneAuthentication();
    }

    console.log("Application initialized successfully");
  }, 100);
});

// Load Issues from localStorage
function loadIssues() {
  const savedIssues = localStorage.getItem("ranchi-civic-issues");
  if (savedIssues) {
    try {
      issues = JSON.parse(savedIssues);
      console.log(`Loaded ${issues.length} issues from localStorage`);
    } catch (e) {
      console.warn("Error loading saved issues, using sample data");
      issues = [...APP_DATA.sampleIssues];
    }
  } else {
    issues = [...APP_DATA.sampleIssues];
    saveIssues();
  }
  initializeIssueIds();
  loadResolvedCount();
}

// Save Issues to localStorage
function saveIssues() {
  try {
    localStorage.setItem("ranchi-civic-issues", JSON.stringify(issues));
    console.log("Issues saved to localStorage");
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}
// Save Resolved Issues Count
function saveResolvedCount() {
  try {
    localStorage.setItem(
      "ranchi-civic-resolved-count",
      resolvedIssuesCount.toString()
    );
    console.log("Resolved count saved:", resolvedIssuesCount);
  } catch (e) {
    console.warn("Could not save resolved count:", e);
  }
}

// Load Resolved Issues Count
function loadResolvedCount() {
  try {
    const savedCount = localStorage.getItem("ranchi-civic-resolved-count");
    if (savedCount) {
      resolvedIssuesCount = parseInt(savedCount) || 0;
      console.log("Loaded resolved count:", resolvedIssuesCount);
    }
  } catch (e) {
    console.warn("Could not load resolved count:", e);
    resolvedIssuesCount = 0;
  }
}

// Check Authentication
function checkAuthentication() {
  const authStatus = localStorage.getItem("ranchi-civic-admin-auth");
  isAuthenticated = authStatus === "true";
  updateAuthStatus();
}

// Update Auth Status Display
function updateAuthStatus() {
  const authStatusElement = document.querySelector(".auth-status");
  if (authStatusElement) {
    if (isAuthenticated) {
      authStatusElement.textContent = "Welcome, Admin";
      if (currentView === "admin") {
        showAdminDashboard();
      }
    } else {
      authStatusElement.textContent = "Welcome, Citizen";
      if (currentView === "admin") {
        showAdminLogin();
      }
    }
  }
}

// Setup Event Listeners
function setupEventListeners() {
  console.log("Setting up event listeners...");

  // Phone Authentication Event Listeners
  const sendOTPBtn = document.getElementById("send-otp-btn");
  if (sendOTPBtn) {
    sendOTPBtn.addEventListener("click", function (e) {
      e.preventDefault();
      sendPhoneOTP();
    });
  }

  const verifyOTPBtn = document.getElementById("verify-otp-btn");
  if (verifyOTPBtn) {
    verifyOTPBtn.addEventListener("click", function (e) {
      e.preventDefault();
      verifyPhoneOTP();
    });
  }

  const resendOTPBtn = document.getElementById("resend-otp-btn");
  if (resendOTPBtn) {
    resendOTPBtn.addEventListener("click", function (e) {
      e.preventDefault();
      resendPhoneOTP();
    });
  }

  const changePhoneBtn = document.querySelector(
    'button[onclick="changePhoneNumber()"]'
  );
  if (changePhoneBtn) {
    changePhoneBtn.addEventListener("click", function (e) {
      e.preventDefault();
      changePhoneNumber();
    });
  }

  // Location Search Event Listeners - ADD THIS SECTION
  console.log("Setting up location search listeners...");

  // Initialize location search service
  if (typeof LocationSearchService !== "undefined") {
    // Already initialized globally
    console.log("Location search service initialized");
  }

  // Ensure detect location button works with new system
  const detectLocationBtn = document.getElementById("detect-location");
  if (detectLocationBtn) {
    // Remove any existing listeners and add new one
    detectLocationBtn.removeEventListener("click", detectCurrentLocation);
    detectLocationBtn.addEventListener("click", function (e) {
      e.preventDefault();
      detectCurrentLocation();
    });
    console.log("Detect location button listener updated");
  }

  // Phone input formatting
  const phoneInput = document.getElementById("phone-number");
  if (phoneInput) {
    phoneInput.addEventListener("input", function (e) {
      // Allow only numbers
      this.value = this.value.replace(/[^0-9]/g, "");
    });

    phoneInput.addEventListener("keypress", function (e) {
      // Allow only numbers, backspace, delete, tab, escape, enter
      if (
        !/[0-9]/.test(e.key) &&
        !["Backspace", "Delete", "Tab", "Escape", "Enter"].includes(e.key)
      ) {
        e.preventDefault();
      }
    });
  }

  // OTP boxes handling
  const otpBoxes = document.querySelectorAll(".otp-box");
  otpBoxes.forEach((box, index) => {
    // Allow only numbers
    box.addEventListener("input", function (e) {
      this.value = this.value.replace(/[^0-9]/g, "");

      // Auto-focus next box
      if (this.value && index < otpBoxes.length - 1) {
        otpBoxes[index + 1].focus();
      }
    });

    // Handle backspace
    box.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !this.value && index > 0) {
        otpBoxes[index - 1].focus();
      }
    });

    // Handle paste
    box.addEventListener("paste", function (e) {
      e.preventDefault();
      const pasteData = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
      const digits = pasteData.split("").slice(0, 6);

      digits.forEach((digit, i) => {
        if (otpBoxes[i]) {
          otpBoxes[i].value = digit;
        }
      });

      // Focus last filled box or next empty
      const nextIndex = Math.min(digits.length, otpBoxes.length - 1);
      otpBoxes[nextIndex].focus();
    });
  });

  // Navigation - Fixed to properly handle clicks
  const navButtons = document.querySelectorAll(".nav-btn");
  navButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const view = this.getAttribute("data-view");
      console.log("Navigation clicked:", view);
      showView(view);
    });
  });

  // Issue Form
  const issueForm = document.getElementById("issue-form");
  if (issueForm) {
    issueForm.addEventListener("submit", handleIssueSubmit);
    console.log("Issue form listener attached");
  }

  // Initialize Camera Functionality
  initializeCamera();

  initializeVoiceRecording();

  // Admin Login
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleAdminLogin(e);
    });
  }

  // Admin Logout
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      handleAdminLogout();
    });
  }

  // Main Header Logout (for phone authentication)
  const headerLogoutBtns = document.querySelectorAll(".header-auth button");
  headerLogoutBtns.forEach((btn) => {
    if (
      btn.textContent.includes("Logout") ||
      btn.textContent.includes("logout")
    ) {
      // Remove any existing onclick attribute
      btn.removeAttribute("onclick");

      btn.addEventListener("click", function (e) {
        e.preventDefault();
        console.log("Header logout clicked"); // Debug log
        phoneLogout();
      });
    }
  });

  // Admin Filters
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", debounce(updateAdminTable, 300));
  }

  const statusFilter = document.getElementById("status-filter");
  if (statusFilter) {
    statusFilter.addEventListener("change", updateAdminTable);
  }

  const categoryFilter = document.getElementById("category-filter");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", updateAdminTable);
  }

  // Map Filters
  setupMapFilters();

  // Modal Close
  const modalCloseButtons = document.querySelectorAll(".modal-close");
  modalCloseButtons.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  const modalBackdrop = document.querySelector(".modal-backdrop");
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeModal);
  }

  // Notification Close
  const notificationClose = document.querySelector(".notification-close");
  if (notificationClose) {
    notificationClose.addEventListener("click", hideNotification);
  }

  console.log("Event listeners setup complete");
}

// Show View - Fixed navigation system
function showView(viewName) {
  console.log("Showing view:", viewName);

  // Update navigation buttons
  const navButtons = document.querySelectorAll(".nav-btn");
  navButtons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-view") === viewName) {
      btn.classList.add("active");
    }
  });

  // Hide all views
  const allViews = document.querySelectorAll(".view");
  allViews.forEach((view) => {
    view.classList.remove("active");
  });

  // Show selected view
  const targetView = document.getElementById(`${viewName}-view`);
  if (targetView) {
    targetView.classList.add("active");
    currentView = viewName;
    console.log("View switched to:", viewName);

    // Initialize view-specific functionality
    if (viewName === "map") {
      setTimeout(() => {
        initializeMap();
      }, 300);
    } else if (viewName === "admin") {
      if (isAuthenticated) {
        showAdminDashboard();
      } else {
        showAdminLogin();
      }
      updateAdminTable();
    }
  } else {
    console.error("Target view not found:", `${viewName}-view`);
  }
  // Initialize view-specific functionality
  if (viewName === "report") {
    // ✅ ADD THIS SECTION
    setTimeout(() => {
      updateHomepageIssues();
    }, 100);
  } else if (viewName === "map") {
    setTimeout(() => {
      initializeMap();
    }, 300);
  } else if (viewName === "admin") {
    if (isAuthenticated) {
      showAdminDashboard();
    } else {
      showAdminLogin();
    }
    updateAdminTable();
  }
}

// Handle Issue Form Submit
function handleIssueSubmit(e) {
  e.preventDefault();
  console.log("Form submitted");

  const formData = new FormData(e.target);
  // ✅ FIXED: Get next ID directly
  const nextId = getNextIssueId();

  const issueData = {
    id: nextId, // ✅ FIXED: Use nextId directly, not as function
    title: formData.get("title")?.trim() || "",
    description: formData.get("description")?.trim() || "",
    category: formData.get("category") || "",
    priority: formData.get("priority") || "medium",
    location: formData.get("location") || "",
    description: formData.get("description")?.trim() || "",
    voiceMessage: getVoiceData(),
    reportedName: formData.get("reporterName")?.trim() || "",
    reportedBy: formData.get("reporterEmail")?.trim() || "",
    reportDate: new Date().toISOString().split("T")[0],
    status: "submitted",
    assignedTo:
      APP_DATA.departments[formData.get("category")] ||
      "Ranchi Municipal Corporation",
    coordinates: getLocationCoordinates(formData.get("location") || ""),
    actualLatitude:
      formData.get("latitude") || getPhotoData()?.geolocation?.latitude || null,
    actualLongitude:
      formData.get("longitude") ||
      getPhotoData()?.geolocation?.longitude ||
      null,
    photo: getPhotoData()?.image || null,
    photoGeolocation: getPhotoData()?.geolocation || null,
    photoCapturedAt: getPhotoData()?.capturedAt || null,
    photoDimensions: getPhotoData()?.dimensions || null,

    lastUpdated: new Date().toISOString().split("T")[0],
  };

  console.log("Issue data:", issueData);

  // Rest of the function remains the same...
  // Validation code
  if (!issueData.title) {
    showNotification("Please enter an issue title.", "error");
    return;
  }

  if (!issueData.description) {
    showNotification("Please provide a description.", "error");
    return;
  }

  if (!issueData.category) {
    showNotification("Please select a category.", "error");
    return;
  }

  if (!issueData.location) {
    showNotification("Please select a location.", "error");
    return;
  }

  if (!issueData.reportedName) {
    showNotification("Please enter your name.", "error");
    return;
  }

  if (!issueData.reportedBy) {
    showNotification("Please enter your email.", "error");
    return;
  }

  if (!isValidEmail(issueData.reportedBy)) {
    showNotification("Please enter a valid email address.", "error");
    return;
  }

  // Add issue
  issues.unshift(issueData);
  saveIssues();
  updateHomepageIssues();
  console.log("Issue added, total issues:", issues.length);

  // Reset form`
  e.target.reset();
  clearPhoto();

  showNotification(
    "Issue reported successfully! Thank you for helping improve Ranchi.",
    "success"
  );

  // Navigate to map after 2 seconds
  //   setTimeout(() => {
  //     showView("map");
  //   }, 2000);
}

// Handle Photo Upload
function handlePhotoUpload(e) {
  const file = e.target.files[0];
  const preview = document.getElementById("photo-preview");

  if (file && preview) {
    const reader = new FileReader();
    reader.onload = function (e) {
      preview.innerHTML = `<img src="${e.target.result}" alt="Issue photo preview">`;
      preview.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  } else if (preview) {
    preview.classList.add("hidden");
  }
}

// Detect Random Location
function detectRandomLocation() {
  const locations = APP_DATA.locations;
  const randomLocation =
    locations[Math.floor(Math.random() * locations.length)];
  const locationSelect = document.getElementById("location");
  if (locationSelect) {
    locationSelect.value = randomLocation.name;
    showNotification("Location detected successfully!", "success");
  }
}

// Get Location Coordinates
function getLocationCoordinates(locationName) {
  if (!locationName) return [23.3441, 85.3096]; // Default Ranchi center

  // First check if we have selected location from search
  if (locationSearchService && locationSearchService.getSelectedLocation()) {
    const selected = locationSearchService.getSelectedLocation();
    return [selected.lat, selected.lon];
  }

  // Check hidden latitude/longitude fields first
  const latInput = document.getElementById("latitude");
  const longInput = document.getElementById("longitude");

  if (latInput && longInput && latInput.value && longInput.value) {
    return [parseFloat(latInput.value), parseFloat(longInput.value)];
  }

  // Fallback to original location matching
  const location = APP_DATA.locations.find((loc) =>
    loc.name.toLowerCase().includes(locationName.toLowerCase())
  );

  if (location) {
    return location.coords;
  }

  // Default to Ranchi center with slight randomization
  return [
    23.3441 + (Math.random() - 0.5) / 2000,
    85.3096 + (Math.random() - 0.5) / 2000,
  ];
}

//Location Detection Function

function detectCurrentLocation() {
  const button = document.getElementById("detect-location");
  const statusElement = document.getElementById("location-status");
  const searchInput = document.getElementById("location-search"); // NEW
  const latInput = document.getElementById("latitude");
  const longInput = document.getElementById("longitude");

  if (!navigator.geolocation) {
    showNotification("Geolocation is not supported by this browser.", "error");
    return;
  }

  // Show loading state
  button.innerHTML = "🔄 Getting Location...";
  button.disabled = true;

  if (statusElement) {
    statusElement.textContent = "Detecting your location...";
    statusElement.style.color = "blue";
  }

  navigator.geolocation.getCurrentPosition(
    async function (position) {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      // Store coordinates
      if (latInput) latInput.value = lat;
      if (longInput) longInput.value = lng;

      try {
        // Use Nominatim API for reverse geocoding
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
        );
        const data = await response.json();

        const locationName = data.display_name || findClosestLocation(lat, lng);

        // Update search input and location field
        if (searchInput) searchInput.value = locationName;
        const locationInput = document.getElementById("location");
        if (locationInput) locationInput.value = locationName;

        // Show selected location using location service
        if (locationSearchService) {
          locationSearchService.showSelectedLocation({
            name: locationName,
            lat: lat,
            lon: lng,
            display_name: locationName,
          });
        }

        // Update status
        if (statusElement) {
          statusElement.textContent = `📍 Location detected: ${locationName}`;
          statusElement.style.color = "green";
        }

        showNotification("Location detected successfully!", "success");
      } catch (error) {
        console.error("Reverse geocoding failed:", error);
        const fallbackLocation = findClosestLocation(lat, lng);

        if (searchInput) searchInput.value = fallbackLocation;
        const locationInput = document.getElementById("location");
        if (locationInput) locationInput.value = fallbackLocation;

        if (statusElement) {
          statusElement.textContent = `📍 ${fallbackLocation}`;
          statusElement.style.color = "orange";
        }

        showNotification(
          "Location detected (name may be approximate)",
          "warning"
        );
      }

      // Reset button
      button.innerHTML = "🎯 Detect Current Location";
      button.disabled = false;
    },
    function (error) {
      console.error("Geolocation error:", error);
      let errorMessage = "Location detection failed";

      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = "Permission denied by user";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = "Location information unavailable";
          break;
        case error.TIMEOUT:
          errorMessage = "Request timed out";
          break;
      }

      if (statusElement) {
        statusElement.textContent = `❌ ${errorMessage}`;
        statusElement.style.color = "red";
      }

      button.innerHTML = "🎯 Detect Current Location";
      button.disabled = false;
      showNotification(errorMessage, "error");
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000,
    }
  );
}

// Find closest predefined location
// Enhanced location detection with zones
// Enhanced location detection with all India coverage
function findClosestLocation(lat, lng) {
  // Use expanded locations or fallback to region detection
  const locations = APP_DATA.locations;
  let closest = locations[0];
  let minDistance = calculateDistance(
    lat,
    lng,
    closest.coords[0],
    closest.coords[1]
  );

  // Find the closest location from predefined list
  locations.forEach((location) => {
    const distance = calculateDistance(
      lat,
      lng,
      location.coords[0],
      location.coords[1]
    );
    if (distance < minDistance) {
      minDistance = distance;
      closest = location;
    }
  });

  // ✅ SMART ZONE-BASED DETECTION FOR ALL INDIA
  if (minDistance <= 2) {
    // Very close - within 2km (exact location)
    return closest.name;
  } else if (minDistance <= 10) {
    // Within 10km - nearby area
    return `Near ${closest.name}`;
  } else if (minDistance <= 25) {
    // Within 25km - broader area
    return `${closest.name} Area`;
  } else if (minDistance <= 50) {
    // Within 50km - regional area
    return `${closest.name} Region`;
  } else {
    // Check if it's within India boundaries (updated for all India)
    if (lat >= 6.5 && lat <= 37.5 && lng >= 68.0 && lng <= 97.5) {
      // Try to determine region within India
      if (lat >= 28.0 && lat <= 37.5) {
        return "North India (Location Detected)";
      } else if (lat >= 22.0 && lat <= 28.0 && lng >= 88.0) {
        return "Northeast India (Location Detected)";
      } else if (lat >= 15.0 && lat <= 25.0 && lng >= 68.0 && lng <= 77.0) {
        return "West India (Location Detected)";
      } else if (lat >= 17.0 && lat <= 25.0 && lng >= 77.0 && lng <= 88.0) {
        return "Central India (Location Detected)";
      } else if (lat >= 8.0 && lat <= 20.0) {
        return "South India (Location Detected)";
      } else {
        return "India (Location Detected)";
      }
    } else {
      return "Outside Service Area";
    }
  }
}

// Calculate distance between two points
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Initialize Map
function initializeMap() {
  const mapContainer = document.getElementById("map");
  if (!mapContainer) {
    console.error("Map container not found");
    return;
  }

  // Remove existing map
  if (map) {
    map.remove();
    map = null;
    markersLayer = null;
  }

  try {
    console.log("Initializing map with location detection...");

    // ✅ NEW: Initialize with default India center first
    map = L.map("map").setView([20.5937, 78.9629], 5); // India center with low zoom

    // Base street layer
    const street = L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }
    ).addTo(map);

    // Satellite layer
    const satellite = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: "Tiles © Esri",
      }
    );

    // Toggle button
    const SatelliteToggle = L.Control.extend({
      options: { position: "bottomright" },
      onAdd: function () {
        const btn = L.DomUtil.create("div", "leaflet-control-satellite");
        btn.innerHTML = "🛰️";
        let isSatellite = false;
        btn.onclick = function () {
          if (!isSatellite) {
            map.removeLayer(street);
            map.addLayer(satellite);
            btn.innerHTML = "🗺️";
            isSatellite = true;
          } else {
            map.removeLayer(satellite);
            map.addLayer(street);
            btn.innerHTML = "🛰️";
            isSatellite = false;
          }
        };
        return btn;
      },
    });

    map.addControl(new SatelliteToggle());

    // Create markers layer
    markersLayer = L.layerGroup().addTo(map);

    // ✅ NEW: Try to detect current location and center map
    detectAndCenterMap();

    // Update markers and stats
    updateMapMarkers();
    updateMapStats();

    console.log("Map initialized successfully");
  } catch (error) {
    console.error("Error initializing map:", error);
    showNotification("Error loading map. Please try again.", "error");
  }
}
// ✅ NEW: Detect Current Location and Center Map
function detectAndCenterMap() {
  if (!navigator.geolocation) {
    console.warn("Geolocation not supported, keeping India center view");
    return;
  }

  // Show location detection status
  showNotification("🌍 Detecting your location for map...", "info");

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      console.log("User location detected:", lat, lng);

      // ✅ Check if location is within India
      if (lat >= 6.5 && lat <= 37.5 && lng >= 68.0 && lng <= 97.5) {
        // Center map on user's location
        map.setView([lat, lng], 13);

        // Add a marker for current location
        const currentLocationMarker = L.marker([lat, lng], {
          icon: L.divIcon({
            className: "current-location-marker",
            html: '<div class="location-pulse">📍</div>',
            iconSize: [30, 30],
            iconAnchor: [15, 15],
          }),
        }).addTo(map);

        currentLocationMarker.bindPopup(`
          <div class="current-location-popup">
            <h4>📍 Your Current Location</h4>
            <p><strong>Coordinates:</strong> ${lat.toFixed(4)}, ${lng.toFixed(
          4
        )}</p>
            <p style="font-size: 12px; color: #666;">Map centered on your location</p>
          </div>
        `);

        showNotification(
          "🎯 Map centered on your current location!",
          "success"
        );
      } else {
        console.warn("Location outside India, keeping India center view");
        map.setView([20.5937, 78.9629], 6); // India center
        showNotification(
          "📍 Location detected outside India. Showing India view.",
          "info"
        );
      }
    },
    function (error) {
      console.warn("Location detection failed:", error);

      // Fallback to India center
      map.setView([20.5937, 78.9629], 6);

      let errorMessage = "Could not detect location. ";
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage += "Location access denied.";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage += "Location unavailable.";
          break;
        case error.TIMEOUT:
          errorMessage += "Location request timed out.";
          break;
        default:
          errorMessage += "Using India center view.";
          break;
      }

      showNotification(`🗺️ ${errorMessage}`, "warning");
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000, // 5 minutes
    }
  );
}

// Update Map Markers
function updateMapMarkers() {
  if (!map || !markersLayer) {
    console.warn("Map not initialized");
    return;
  }

  markersLayer.clearLayers();
  const filteredIssues = getFilteredMapIssues();

  filteredIssues.forEach((issue) => {
    const category = APP_DATA.categories[issue.category];
    if (!category || !issue.coordinates) return;

    const marker = L.marker(issue.coordinates, {
      icon: L.divIcon({
        className: "custom-marker",
        html: `<div class="custom-marker" style="background-color: ${category.color}">${category.icon}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      }),
    });

    const popupContent = `
            <div class="popup-issue">
                <h4>${issue.title}</h4>
                <p><strong>Category:</strong> ${category.name}</p>
                <p><strong>Status:</strong> ${getStatusDisplay(
                  issue.status
                )}</p>
                <p><strong>Location:</strong> ${issue.location}</p>
                <p><strong>Priority:</strong> ${issue.priority}</p>
            </div>
        `;

    marker.bindPopup(popupContent);
    markersLayer.addLayer(marker);
  });

  console.log(`Added ${filteredIssues.length} markers to map`);
}

// Setup Map Filters
function setupMapFilters() {
  // Category filters
  const categoryFilters = document.querySelectorAll(
    "#category-filters .filter-btn"
  );
  categoryFilters.forEach((btn) => {
    btn.addEventListener("click", function () {
      const category = this.getAttribute("data-category");
      toggleMapFilter("categories", category);
      this.classList.toggle("active");
      updateMapMarkers();
      updateMapStats();
    });
  });

  // Status filters
  const statusFilters = document.querySelectorAll(
    "#status-filters .filter-btn"
  );
  statusFilters.forEach((btn) => {
    btn.addEventListener("click", function () {
      const status = this.getAttribute("data-status");
      toggleMapFilter("statuses", status);
      this.classList.toggle("active");
      updateMapMarkers();
      updateMapStats();
    });
  });

  // Clear filters
  const clearFiltersBtn = document.getElementById("clear-filters");
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", function () {
      mapFilters = { categories: [], statuses: [] };
      const allFilterBtns = document.querySelectorAll(".filter-btn");
      allFilterBtns.forEach((btn) => {
        btn.classList.remove("active");
      });
      updateMapMarkers();
      updateMapStats();
    });
  }
}

// Toggle Map Filter
function toggleMapFilter(type, value) {
  const filters = mapFilters[type];
  const index = filters.indexOf(value);

  if (index > -1) {
    filters.splice(index, 1);
  } else {
    filters.push(value);
  }
}

// Get Filtered Map Issues
function getFilteredMapIssues() {
  return issues.filter((issue) => {
    const categoryMatch =
      mapFilters.categories.length === 0 ||
      mapFilters.categories.includes(issue.category);
    const statusMatch =
      mapFilters.statuses.length === 0 ||
      mapFilters.statuses.includes(issue.status);
    return categoryMatch && statusMatch;
  });
}

// Update Map Stats
function updateMapStats() {
  const filteredIssues = getFilteredMapIssues();
  const totalIssues = filteredIssues.length;
  const pendingIssues = filteredIssues.filter(
    (issue) => issue.status !== "resolved"
  ).length;
  const resolvedIssues = filteredIssues.filter(
    (issue) => issue.status === "resolved"
  ).length;

  const totalElement = document.getElementById("total-issues");
  const pendingElement = document.getElementById("pending-issues");
  const resolvedElement = document.getElementById("resolved-issues");

  if (totalElement) totalElement.textContent = totalIssues;
  if (pendingElement) pendingElement.textContent = pendingIssues;
  if (resolvedElement) resolvedElement.textContent = resolvedIssues;
}

// Handle Admin Login
function handleAdminLogin(e) {
  e.preventDefault();

  const username = document.getElementById("username")?.value.trim() || "";
  const password = document.getElementById("password")?.value.trim() || "";

  if (username === "admin@civic.gov" && password === "1234") {
    isAuthenticated = true;
    localStorage.setItem("ranchi-civic-admin-auth", "true");
    showNotification("Admin login successful!", "success");
    updateAuthStatus();
  } else {
    showNotification(
      "Invalid credentials. Use admin@civic.gov / 1234",
      "error"
    );
  }
}

// Handle Admin Logout
function handleAdminLogout() {
  isAuthenticated = false;
  localStorage.removeItem("ranchi-civic-admin-auth");
  showNotification("Logged out successfully!", "success");
  updateAuthStatus();
}
// ✅ UPDATE HOMEPAGE ISSUES DISPLAY
function updateHomepageIssues() {
  const issuesList = document.getElementById("homepage-issues-list");
  const totalCount = document.getElementById("home-total-count");
  const pendingCount = document.getElementById("home-pending-count");

  if (!issuesList) return;

  // Calculate stats
  const total = issues.length;
  const pending = issues.filter((issue) => issue.status !== "resolved").length;

  // Update stats
  if (totalCount) totalCount.textContent = total;
  if (pendingCount) pendingCount.textContent = pending;

  // Clear existing issues
  issuesList.innerHTML = "";

  // Show empty state if no issues
  if (issues.length === 0) {
    issuesList.innerHTML = `
      <div class="issues-empty">
        <h3>📝 No Issues Yet</h3>
        <p>Submit the first civic issue to get started!</p>
      </div>
    `;
    return;
  }

  // ✅ SHOW LATEST 10 ISSUES (most recent first, but display from bottom)
  const recentIssues = issues.slice(0, 10);

  recentIssues.forEach((issue) => {
    const category = APP_DATA.categories[issue.category];
    if (!category) return;

    const issueCard = document.createElement("div");
    issueCard.className = "issue-card";
    issueCard.innerHTML = `
      <div class="issue-priority ${issue.priority}"></div>
      <div class="issue-card-header">
        <h4 class="issue-title">${issue.title}</h4>
        <span class="issue-category">${category.icon} ${category.name}</span>
      </div>
      <p class="issue-description">${issue.description}</p>
      <div class="issue-meta">
        <span class="issue-location">📍 ${issue.location}</span>
        <span class="issue-status ${issue.status}">${getStatusDisplay(
      issue.status
    )}</span>
        <span class="issue-date">${formatDate(issue.reportDate)}</span>
      </div>
    `;

    issuesList.appendChild(issueCard);
  });
}

// ✅ FORMAT DATE FOR DISPLAY
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return "Today";
  if (diffDays === 2) return "Yesterday";
  if (diffDays <= 7) return `${diffDays - 1} days ago`;

  return date.toLocaleDateString();
}

// Show Admin Login
function showAdminLogin() {
  const loginElement = document.getElementById("admin-login");
  const dashboardElement = document.getElementById("admin-dashboard");

  if (loginElement) loginElement.classList.remove("hidden");
  if (dashboardElement) dashboardElement.classList.add("hidden");
}

// Show Admin Dashboard
function showAdminDashboard() {
  const loginElement = document.getElementById("admin-login");
  const dashboardElement = document.getElementById("admin-dashboard");

  if (loginElement) loginElement.classList.add("hidden");
  if (dashboardElement) dashboardElement.classList.remove("hidden");

  updateAdminStats();
  updateAdminTable();
}

// Update Admin Stats
function updateAdminStats() {
  const totalIssues = issues.length;
  const submittedIssues = issues.filter(
    (issue) => issue.status === "submitted"
  ).length;
  const progressIssues = issues.filter(
    (issue) => issue.status === "in_progress"
  ).length;
  // ✅ USE TRACKED RESOLVED COUNT + CURRENT RESOLVED ISSUES
  const currentResolvedIssues = issues.filter(
    (issue) => issue.status === "resolved"
  ).length;
  const totalResolvedIssues = resolvedIssuesCount + currentResolvedIssues;

  const elements = {
    total: document.getElementById("admin-total-issues"),
    submitted: document.getElementById("admin-submitted-issues"),
    progress: document.getElementById("admin-progress-issues"),
    resolved: document.getElementById("admin-resolved-issues"),
  };

  if (elements.total) elements.total.textContent = totalIssues;
  if (elements.submitted) elements.submitted.textContent = submittedIssues;
  if (elements.progress) elements.progress.textContent = progressIssues;
  if (elements.resolved) elements.resolved.textContent = totalResolvedIssues;
}

// Update Admin Table
function updateAdminTable() {
  const searchTerm =
    document.getElementById("search-input")?.value.toLowerCase() || "";
  const statusFilter = document.getElementById("status-filter")?.value || "";
  const categoryFilter =
    document.getElementById("category-filter")?.value || "";

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      !searchTerm ||
      issue.title.toLowerCase().includes(searchTerm) ||
      issue.description.toLowerCase().includes(searchTerm) ||
      issue.location.toLowerCase().includes(searchTerm) ||
      issue.reportedName.toLowerCase().includes(searchTerm);

    const matchesStatus = !statusFilter || issue.status === statusFilter;
    const matchesCategory =
      !categoryFilter || issue.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const tbody = document.getElementById("issues-tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (filteredIssues.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align: center; padding: 40px; color: var(--color-text-secondary);">
          No issues found matching your criteria
        </td>
      </tr>
    `;
    return;
  }

  filteredIssues.forEach((issue) => {
    const category = APP_DATA.categories[issue.category];
    if (!category) return;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>#${issue.id}</td>
      <td>
        <span class="issue-title-clickable" onclick="showIssueDetailsModal(${
          issue.id
        })" title="Click to view details">
          ${issue.title}
        </span>
      </td>
      <td>${category.icon} ${category.name}</td>
      <td title="${issue.location}">${issue.location}</td>
      <td><span class="status-badge ${issue.status}">${getStatusDisplay(
      issue.status
    )}</span></td>
      <td><span class="priority-badge ${issue.priority}">${
      issue.priority
    }</span></td>
      <td>${issue.reportedName}</td>
      <td>${issue.reportDate}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-outline btn-xs" onclick="updateIssueStatus(${
            issue.id
          })" title="Update Status">
            🔄 Update
          </button>
        </div>
      </td>
    `;

    tbody.appendChild(row);
  });

  console.log(`Updated admin table with ${filteredIssues.length} issues`);
}

// Show Issue Details Modal with Animation
function showIssueDetailsModal(issueId) {
  const issue = issues.find((i) => i.id === issueId);
  if (!issue) {
    showNotification("Issue not found", "error");
    return;
  }

  const category = APP_DATA.categories[issue.category];
  if (!category) return;

  // Format date for display
  const formattedDate = new Date(issue.reportDate).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedLastUpdated = new Date(issue.lastUpdated).toLocaleDateString(
    "en-IN",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  // Build photo section
  let photoSection = "";
  if (issue.photo) {
    photoSection = `
      <div class="issue-detail-section">
        <h4>📸 Photo Evidence</h4>
        <div class="issue-photo-container">
          <img src="${issue.photo}" alt="Issue Photo" class="issue-detail-photo" />
        </div>
      </div>
    `;
  }

  // Build coordinates section
  let coordinatesSection = "";
  if (issue.actualLatitude && issue.actualLongitude) {
    coordinatesSection = `
      <div class="issue-detail-section">
        <h4>🌍 GPS Coordinates</h4>
        <p><strong>Latitude:</strong> ${issue.actualLatitude}</p>
        <p><strong>Longitude:</strong> ${issue.actualLongitude}</p>
        <button class="btn btn-secondary btn-sm" onclick="openLocationInMaps(${issue.actualLatitude}, ${issue.actualLongitude})">
          🗺️ Open in Maps
        </button>
      </div>
    `;
  }

  const modalContent = `
    <div class="issue-details-modal">
      <div class="issue-detail-header">
        <div class="issue-priority-indicator ${issue.priority}"></div>
        <h2>${issue.title}</h2>
        <span class="issue-detail-status ${issue.status}">
          ${getStatusDisplay(issue.status)}
        </span>
      </div>

      <div class="issue-detail-meta">
        <span class="issue-detail-category">
          ${category.icon} ${category.name}
        </span>
        <span class="issue-detail-date">
          📅 Reported: ${formattedDate}
        </span>
        <span class="issue-detail-date">
          🔄 Updated: ${formattedLastUpdated}
        </span>
      </div>

      <div class="issue-detail-section">
  <h4>📝 Description</h4>
  <p class="issue-description-full">${
    issue.description || "No description provided."
  }</p>
  ${
    issue.voiceMessage
      ? `<div class="voice-admin-playback">
            <audio controls src="${URL.createObjectURL(
              issue.voiceMessage
            )}"></audio>
            <small style="color:var(--color-text-secondary)">Voice message attached</small>
         </div>`
      : ""
  }
</div>


        <div class="issue-detail-section">
          <h4>📍 Location</h4>
          <p><strong>Address:</strong> ${issue.location}</p>
          <p><strong>Assigned to:</strong> ${issue.assignedTo}</p>
        </div>

        ${coordinatesSection}

        <div class="issue-detail-section">
          <h4>👤 Reporter Information</h4>
          <p><strong>Name:</strong> ${issue.reportedName}</p>
          <p><strong>Email:</strong> ${issue.reportedBy}</p>
        </div>

        ${photoSection}

        <div class="issue-detail-actions">
          <button class="btn btn-primary" onclick="updateIssueStatus(${
            issue.id
          }); closeModal();">
            🔄 Update Status
          </button>
          <button class="btn btn-secondary" onclick="closeModal();">
            ❌ Close
          </button>
        </div>
      </div>
    </div>
  `;

  showModal(modalContent);
}

// Open location in maps
function openLocationInMaps(lat, lng) {
  const url = `https://www.google.com/maps?q=${lat},${lng}`;
  window.open(url, "_blank");
}

// Update Issue Status - Show Resolved First, Then Delete
function updateIssueStatus(issueId) {
  const issue = issues.find((i) => i.id === issueId);
  if (!issue) return;

  const statuses = ["submitted", "in_progress", "resolved"];
  const currentIndex = statuses.indexOf(issue.status);
  const nextIndex = (currentIndex + 1) % statuses.length;
  const newStatus = statuses[nextIndex];

  // ✅ CHECK IF ISSUE IS BEING RESOLVED
  if (newStatus === "resolved") {
    // Show confirmation dialog
    const confirmResolve = confirm(
      `📋 RESOLVE ISSUE\n\n` +
        `Issue: "${issue.title}"\n` +
        `Location: ${issue.location}\n\n` +
        `Mark this issue as resolved?\n` +
        `(It will be automatically deleted after 3 seconds)`
    );

    if (confirmResolve) {
      // ✅ FIRST: Update status to resolved and show it
      issue.status = "resolved";
      issue.lastUpdated = new Date().toISOString().split("T")[0];

      // Save and update displays
      saveIssues();
      updateAdminStats();
      updateAdminTable();
      updateHomepageIssues();

      // Update map if currently viewing
      if (currentView === "map") {
        updateMapMarkers();
        updateMapStats();
      }

      showNotification(
        `✅ Issue marked as RESOLVED! Deleting in 3 seconds...`,
        "success"
      );

      // ✅ SECOND: Wait 3 seconds, then delete and increment resolved count
      setTimeout(() => {
        // Increment resolved count
        resolvedIssuesCount++;
        saveResolvedCount();

        // Delete the issue from array
        const issueIndex = issues.findIndex((i) => i.id === issueId);
        if (issueIndex > -1) {
          issues.splice(issueIndex, 1);

          // Save and update displays again
          saveIssues();
          updateAdminStats();
          updateAdminTable();
          updateHomepageIssues();

          // Update map if currently viewing
          if (currentView === "map") {
            updateMapMarkers();
            updateMapStats();
          }

          showNotification(
            `🗑️ Resolved issue deleted! Total resolved: ${resolvedIssuesCount}`,
            "success"
          );
        }
      }, 3000); // 3 second delay
    } else {
      // User cancelled - don't update status
      return;
    }
  } else {
    // ✅ NORMAL STATUS UPDATE (NOT RESOLVED)
    issue.status = newStatus;
    issue.lastUpdated = new Date().toISOString().split("T")[0];

    saveIssues();
    updateAdminStats();
    updateAdminTable();
    updateHomepageIssues();

    showNotification(
      `Issue status updated to ${getStatusDisplay(newStatus)}!`,
      "success"
    );
  }
}

// Get Status Display
function getStatusDisplay(status) {
  const statusMap = {
    submitted: "📝 Submitted",
    in_progress: "⚙️ In Progress",
    resolved: "✅ Resolved",
  };
  return statusMap[status] || status;
}

// Show Notification
function showNotification(message, type = "success") {
  const notification = document.getElementById("notification");
  const messageElement = notification?.querySelector(".notification-message");

  if (!notification || !messageElement) {
    console.log("Notification:", message);
    return;
  }

  messageElement.textContent = message;
  notification.className = `notification ${type}`;
  notification.classList.remove("hidden");

  // Auto hide after 4 seconds
  setTimeout(() => {
    hideNotification();
  }, 4000);
}

// Hide Notification
function hideNotification() {
  const notification = document.getElementById("notification");
  if (notification) {
    notification.classList.add("hidden");
  }
}

// Show Modal
function showModal(content) {
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modal-body");

  if (modal && modalBody) {
    modalBody.innerHTML = content;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

// Close Modal
function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }
}

// Utility Functions

// ✅ COMPACT VOICE RECORDING VARIABLES
let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;
let recordingTimer = null;
let recordingStartTime = null;
let recordedAudioBlob = null;

// ✅ INITIALIZE COMPACT VOICE RECORDING
function initializeVoiceRecording() {
  const micBtn = document.getElementById("voice-mic-btn");
  const stopBtn = document.getElementById("stop-recording-btn");
  const deleteBtn = document.getElementById("voice-delete-compact-btn");
  const addTextBtn = document.getElementById("voice-add-text-btn");
  const playBtn = document.getElementById("voice-play-btn");

  if (!micBtn) return;

  // Mic button click
  micBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (!isRecording && !recordedAudioBlob) {
      startVoiceRecording();
    } else if (recordedAudioBlob) {
      showVoicePlayback();
    }
  });

  // Stop recording
  if (stopBtn) {
    stopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      stopVoiceRecording();
    });
  }

  // Delete recording
  if (deleteBtn) {
    deleteBtn.addEventListener("click", function (e) {
      e.preventDefault();
      clearVoiceRecording();
    });
  }

  // Add to text
  if (addTextBtn) {
    addTextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      addVoiceToDescription();
    });
  }

  // Play/pause
  if (playBtn) {
    playBtn.addEventListener("click", function (e) {
      e.preventDefault();
      toggleAudioPlayback();
    });
  }
}

// ✅ START COMPACT VOICE RECORDING
async function startVoiceRecording() {
  const micBtn = document.getElementById("voice-mic-btn");
  const statusCompact = document.getElementById("voice-status-compact");
  const textarea = document.getElementById("description");
  const recordingPulse = document.querySelector(".recording-pulse");

  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showNotification(
        "Voice recording not supported in this browser",
        "error"
      );
      return;
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        sampleRate: 44100,
      },
    });

    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });

    mediaRecorder.ondataavailable = function (event) {
      if (event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = function () {
      recordedAudioBlob = new Blob(recordedChunks, { type: "audio/webm" });
      showVoicePlayback();
      stream.getTracks().forEach((track) => track.stop());
    };

    mediaRecorder.start(100);
    isRecording = true;
    recordingStartTime = Date.now();

    // Update UI
    micBtn.classList.add("recording");
    if (textarea) textarea.classList.add("recording");
    if (recordingPulse) recordingPulse.classList.remove("hidden");
    if (statusCompact) statusCompact.classList.remove("hidden");

    startRecordingTimer();
    showNotification("🎤 Recording... Speak clearly!", "success");
  } catch (error) {
    console.error("Voice recording error:", error);
    let errorMessage = "Could not start voice recording. ";

    if (error.name === "NotAllowedError") {
      errorMessage += "Please allow microphone access.";
    } else if (error.name === "NotFoundError") {
      errorMessage += "No microphone found.";
    } else {
      errorMessage += "Check your microphone settings.";
    }

    showNotification(errorMessage, "error");
    resetVoiceUI();
  }
}

// ✅ STOP COMPACT VOICE RECORDING
function stopVoiceRecording() {
  if (mediaRecorder && isRecording) {
    mediaRecorder.stop();
    isRecording = false;

    clearInterval(recordingTimer);
    recordingTimer = null;

    const micBtn = document.getElementById("voice-mic-btn");
    const statusCompact = document.getElementById("voice-status-compact");
    const textarea = document.getElementById("description");
    const recordingPulse = document.querySelector(".recording-pulse");

    micBtn.classList.remove("recording");
    micBtn.classList.add("has-recording");
    if (textarea) {
      textarea.classList.remove("recording");
      textarea.classList.add("has-voice-recording");
    }
    if (recordingPulse) recordingPulse.classList.add("hidden");
    if (statusCompact) statusCompact.classList.add("hidden");

    showNotification("🎵 Recording completed!", "success");
  }
}

// ✅ SHOW VOICE PLAYBACK
function showVoicePlayback() {
  const playbackCompact = document.getElementById("voice-playback-compact");
  const audioElement = document.getElementById("voice-audio-compact");
  const durationText = document.getElementById("voice-duration-text");

  if (recordedAudioBlob && playbackCompact && audioElement) {
    const audioUrl = URL.createObjectURL(recordedAudioBlob);
    audioElement.src = audioUrl;

    // Calculate duration
    const duration = Math.round((Date.now() - recordingStartTime) / 1000);
    if (durationText) {
      durationText.textContent = `${Math.floor(duration / 60)}:${(duration % 60)
        .toString()
        .padStart(2, "0")}`;
    }

    playbackCompact.classList.remove("hidden");
  }
}

// ✅ RECORDING TIMER
function startRecordingTimer() {
  let seconds = 0;
  const timerElement = document.getElementById("recording-time");

  recordingTimer = setInterval(() => {
    seconds++;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (timerElement) {
      timerElement.textContent = `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
    }

    // Auto-stop after 3 minutes
    if (seconds >= 180) {
      stopVoiceRecording();
      showNotification("Recording stopped after 3 minutes", "info");
    }
  }, 1000);
}

// ✅ TOGGLE AUDIO PLAYBACK
function toggleAudioPlayback() {
  const audio = document.getElementById("voice-audio-compact");
  const playBtn = document.getElementById("voice-play-btn");

  if (audio && playBtn) {
    if (audio.paused) {
      audio.play();
      playBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
    } else {
      audio.pause();
      playBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    }
  }
}

// ✅ ADD VOICE TO DESCRIPTION
function addVoiceToDescription() {
  const textarea = document.getElementById("description");
  const currentText = textarea.value.trim();

  const voiceNote = "🎤 [Voice message recorded - audio attached]";

  if (currentText) {
    textarea.value = currentText + "\n\n" + voiceNote;
  } else {
    textarea.value = voiceNote;
  }

  showNotification("Voice message note added to description!", "success");
}

// ✅ CLEAR VOICE RECORDING
function clearVoiceRecording() {
  const micBtn = document.getElementById("voice-mic-btn");
  const playbackCompact = document.getElementById("voice-playback-compact");
  const textarea = document.getElementById("description");

  recordedAudioBlob = null;
  recordedChunks = [];

  if (micBtn) {
    micBtn.classList.remove("recording", "has-recording");
  }
  if (textarea) {
    textarea.classList.remove("recording", "has-voice-recording");
  }
  if (playbackCompact) {
    playbackCompact.classList.add("hidden");
  }

  resetVoiceUI();
  showNotification("Voice recording deleted", "success");
}

// ✅ RESET VOICE UI
function resetVoiceUI() {
  const micBtn = document.getElementById("voice-mic-btn");
  const statusCompact = document.getElementById("voice-status-compact");
  const playbackCompact = document.getElementById("voice-playback-compact");
  const textarea = document.getElementById("description");
  const recordingPulse = document.querySelector(".recording-pulse");

  isRecording = false;

  if (micBtn) micBtn.classList.remove("recording", "has-recording");
  if (textarea) textarea.classList.remove("recording", "has-voice-recording");
  if (recordingPulse) recordingPulse.classList.add("hidden");
  if (statusCompact) statusCompact.classList.add("hidden");
  if (playbackCompact) playbackCompact.classList.add("hidden");

  if (recordingTimer) {
    clearInterval(recordingTimer);
    recordingTimer = null;
  }
}

// ✅ GET VOICE DATA FOR FORM SUBMISSION
function getVoiceData() {
  return recordedAudioBlob;
}

// ✅ MAKE FUNCTIONS GLOBALLY ACCESSIBLE
window.initializeVoiceRecording = initializeVoiceRecording;
window.getVoiceData = getVoiceData;
window.clearVoiceRecording = clearVoiceRecording;

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
// Camera and Photo Variables
let currentStream = null;
let capturedPhotoData = null;
let photoGeolocation = null;

// Initialize Camera Functionality
function initializeCamera() {
  const cameraBtn = document.getElementById("camera-btn");
  const retakeBtn = document.getElementById("retake-btn");
  const cameraModal = document.getElementById("camera-modal");
  const closeCameraBtn = document.getElementById("close-camera");
  const cancelCameraBtn = document.getElementById("cancel-camera");
  const captureBtn = document.getElementById("capture-btn");
  const video = document.getElementById("camera-video");
  const canvas = document.getElementById("camera-canvas");

  if (cameraBtn) {
    cameraBtn.addEventListener("click", openCameraWithLocation);
  }

  if (retakeBtn) {
    retakeBtn.addEventListener("click", openCameraWithLocation);
  }

  if (closeCameraBtn) {
    closeCameraBtn.addEventListener("click", closeCamera);
  }

  if (cancelCameraBtn) {
    cancelCameraBtn.addEventListener("click", closeCamera);
  }

  if (captureBtn) {
    captureBtn.addEventListener("click", capturePhoto);
  }

  // Close camera when clicking outside modal
  if (cameraModal) {
    cameraModal.addEventListener("click", function (e) {
      if (e.target === cameraModal) {
        closeCamera();
      }
    });
  }
}
// ✅ GET NEXT SEQUENTIAL ISSUE ID
function getNextIssueId() {
  let maxId = 0;

  // Find the highest existing ID
  issues.forEach((issue) => {
    if (typeof issue.id === "number" && issue.id > maxId) {
      maxId = issue.id;
    }
  });

  // Return next sequential number
  return maxId + 1;
}

// ✅ INITIALIZE EXISTING ISSUES WITH PROPER IDs (run once)
function initializeIssueIds() {
  let needsUpdate = false;

  issues.forEach((issue, index) => {
    // If issue has timestamp-based ID (very large number), replace it
    if (issue.id > 100000) {
      issue.id = index + 1;
      needsUpdate = true;
    }
  });

  // Save if any IDs were updated
  if (needsUpdate) {
    saveIssues();
    console.log("Issue IDs normalized to sequential numbers");
  }
}

// ✅ RESET ISSUE ID COUNTER (for testing - optional)
function resetIssueIds() {
  issues.forEach((issue, index) => {
    issue.id = index + 1;
  });
  saveIssues();
  updateAdminTable();
  updateHomepageIssues();
  console.log("All issue IDs reset to sequential numbers");
}

// Open Camera Function
async function openCameraWithLocation() {
  const cameraModal = document.getElementById("camera-modal");
  const video = document.getElementById("camera-video");

  try {
    // STEP 1: Get current location first
    showNotification("Getting your location and camera access...", "info");

    await getCurrentLocationForPhoto();

    // STEP 2: Then get camera access
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showNotification("Camera not supported on this device", "error");
      return;
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "environment", // Use back camera on mobile
        width: { ideal: 1920 },
        height: { ideal: 1080 },
      },
    });

    currentStream = stream;
    video.srcObject = stream;
    cameraModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    showNotification(
      "Camera ready! Position and capture the issue.",
      "success"
    );
  } catch (error) {
    console.error("Camera access error:", error);

    let errorMessage = "Could not access camera. ";
    if (error.name === "NotAllowedError") {
      errorMessage += "Please allow camera access.";
    } else if (error.name === "NotFoundError") {
      errorMessage += "No camera found on this device.";
    } else {
      errorMessage += "Check camera settings.";
    }

    showNotification(errorMessage, "error");
  }
}

// ✅ NEW: Get Current Location for Photo
// Get Current Location for Photo
function getCurrentLocationForPhoto() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      console.warn("Geolocation not supported");
      photoGeolocation = null;
      resolve(); // Don't fail, just continue without location
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        photoGeolocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date().toISOString(),
        };
        console.log("Location captured for photo:", photoGeolocation);
        resolve();
      },
      (error) => {
        console.warn("Location access failed:", error);
        photoGeolocation = null;
        resolve(); // Don't fail, just continue without location
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 300000,
      }
    );
  });
}

// Close Camera
function closeCamera() {
  const cameraModal = document.getElementById("camera-modal");

  if (currentStream) {
    currentStream.getTracks().forEach((track) => track.stop());
    currentStream = null;
  }

  cameraModal.classList.add("hidden");
  document.body.style.overflow = "";
}

// Capture Photo
function capturePhoto() {
  const video = document.getElementById("camera-video");
  const canvas = document.getElementById("camera-canvas");
  const ctx = canvas.getContext("2d");

  if (!video || !canvas) {
    showNotification("Camera components not found", "error");
    return;
  }

  // Set canvas size to video size
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Draw video frame to canvas
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Convert to blob
  canvas.toBlob(
    (blob) => {
      capturedPhotoData = {
        image: canvas.toDataURL("image/jpeg", 0.8),
        blob: blob,
        dimensions: {
          width: canvas.width,
          height: canvas.height,
        },
        geolocation: photoGeolocation,
        capturedAt: new Date().toISOString(),
      };

      showPhotoPreview();
      closeCamera();
      showNotification("Photo captured successfully!", "success");
    },
    "image/jpeg",
    0.8
  );
}

// Show Photo Preview
function showPhotoPreview() {
  const preview = document.getElementById("photo-preview");
  const cameraBtn = document.getElementById("camera-btn");
  const retakeBtn = document.getElementById("retake-btn");

  if (preview && capturedPhotoData) {
    preview.innerHTML = `
      <img src="${
        capturedPhotoData.image
      }" alt="Captured photo" class="captured-photo-preview">
      ${
        capturedPhotoData.geolocation
          ? `<div class="photo-location-info">📍 Location: ${capturedPhotoData.geolocation.latitude.toFixed(
              4
            )}, ${capturedPhotoData.geolocation.longitude.toFixed(4)}</div>`
          : '<div class="photo-location-info">⚠️ No location data</div>'
      }
    `;
    preview.classList.remove("hidden");

    if (cameraBtn) cameraBtn.classList.add("hidden");
    if (retakeBtn) retakeBtn.classList.remove("hidden");
  }
}

// Get Photo Data
function getPhotoData() {
  return capturedPhotoData;
}

// Clear Photo
function clearPhoto() {
  capturedPhotoData = null;
  photoGeolocation = null;

  const preview = document.getElementById("photo-preview");
  const cameraBtn = document.getElementById("camera-btn");
  const retakeBtn = document.getElementById("retake-btn");

  if (preview) {
    preview.innerHTML = "";
    preview.classList.add("hidden");
  }
  if (cameraBtn) cameraBtn.classList.remove("hidden");
  if (retakeBtn) retakeBtn.classList.add("hidden");
}

// ✅ NEW: Update Camera UI with Location Info
function updateCameraLocationDisplay() {
  const cameraHeader = document.querySelector(".camera-header h3");

  if (photoGeolocation && cameraHeader) {
    cameraHeader.innerHTML = `
      📸 Take Photo 
      <small style="display: block; font-size: 12px; font-weight: normal; color: #666; margin-top: 4px;">
        📍 Location: ${photoGeolocation.latitude.toFixed(
          4
        )}, ${photoGeolocation.longitude.toFixed(4)}
      </small>
    `;
  } else if (cameraHeader) {
    cameraHeader.innerHTML = `
      📸 Take Photo 
      <small style="display: block; font-size: 12px; font-weight: normal; color: orange; margin-top: 4px;">
        ⚠️ No location data
      </small>
    `;
  }
}

// ✅ NEW: Handle Camera/Location Errors
function handleCameraLocationError(error) {
  let errorMessage = "Could not access camera or location. ";

  if (error.name === "NotAllowedError") {
    errorMessage += "Please allow camera and location permissions.";
  } else if (error.name === "NotFoundError") {
    errorMessage += "Camera not found on this device.";
  } else if (error.code === 1) {
    errorMessage += "Location access denied.";
  } else {
    errorMessage += "Please check your device settings.";
  }

  showNotification(errorMessage, "error");
}

// Close Camera Function
function closeCamera() {
  const cameraModal = document.getElementById("camera-modal");
  const video = document.getElementById("camera-video");

  // Stop camera stream
  if (currentStream) {
    currentStream.getTracks().forEach((track) => {
      track.stop();
    });
    currentStream = null;
  }

  // Hide modal
  cameraModal.classList.add("hidden");
  document.body.style.overflow = "";
  video.srcObject = null;
}

// Capture Photo Function
// ✅ ENHANCED: Capture Photo with Embedded Location
function capturePhoto() {
  const video = document.getElementById("camera-video");
  const canvas = document.getElementById("camera-canvas");
  const preview = document.getElementById("photo-preview");
  const cameraBtn = document.getElementById("camera-btn");
  const retakeBtn = document.getElementById("retake-btn");

  // Set canvas dimensions to match video
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Draw video frame to canvas
  const context = canvas.getContext("2d");
  context.drawImage(video, 0, 0, canvas.width, canvas.height);

  // ✅ EMBED LOCATION DATA IN IMAGE (as base64 with metadata)
  const imageData = canvas.toDataURL("image/jpeg", 0.9);

  // ✅ CREATE PHOTO OBJECT WITH LOCATION METADATA
  capturedPhotoData = {
    imageData: imageData,
    geolocation: photoGeolocation,
    capturedAt: new Date().toISOString(),
    dimensions: {
      width: canvas.width,
      height: canvas.height,
    },
  };

  // ✅ Show enhanced preview with location info
  const locationInfo = photoGeolocation
    ? `📍 Location: ${photoGeolocation.latitude.toFixed(
        6
      )}, ${photoGeolocation.longitude.toFixed(6)}`
    : "📍 No location data";

  preview.innerHTML = `
    <img src="${imageData}" alt="Captured photo with location">
    <div style="margin-top: 10px; padding: 8px; background: rgba(76, 175, 80, 0.1); border-radius: 4px;">
      <p style="margin: 0; color: var(--color-success); font-weight: 500; font-size: 14px;">
        📸 Photo captured successfully!
      </p>
      <p style="margin: 4px 0 0 0; color: var(--color-text-secondary); font-size: 12px;">
        ${locationInfo}
      </p>
      <p style="margin: 4px 0 0 0; color: var(--color-text-secondary); font-size: 11px;">
        🕐 ${new Date().toLocaleString()}
      </p>
    </div>
  `;

  preview.classList.remove("hidden");
  preview.classList.add("has-photo");

  // Update buttons
  cameraBtn.textContent = "📷 Photo with Location";
  cameraBtn.style.backgroundColor = "var(--color-success)";
  retakeBtn.classList.remove("hidden");

  // ✅ Auto-fill location fields if empty
  fillLocationFieldsFromPhoto();

  // Close camera
  closeCamera();

  const locationText = photoGeolocation
    ? "with GPS coordinates"
    : "without location data";
  showNotification(`📸 Photo captured ${locationText}!`, "success");
}

// ✅ NEW: Auto-fill location fields from photo GPS
function fillLocationFieldsFromPhoto() {
  if (!photoGeolocation) return;

  const latInput = document.getElementById("latitude");
  const lngInput = document.getElementById("longitude");
  const locationSelect = document.getElementById("location");

  // Fill hidden coordinate fields
  if (latInput && !latInput.value) {
    latInput.value = photoGeolocation.latitude;
  }
  if (lngInput && !lngInput.value) {
    lngInput.value = photoGeolocation.longitude;
  }

  // Try to find closest location or set generic location
  if (locationSelect && !locationSelect.value) {
    const closestLocation = findClosestLocation(
      photoGeolocation.latitude,
      photoGeolocation.longitude
    );
    locationSelect.value = closestLocation;

    // Update location status
    const locationStatus = document.getElementById("location-status");
    if (locationStatus) {
      locationStatus.textContent = `📍 Location detected from photo: ${closestLocation}`;
      locationStatus.style.color = "green";
    }
  }
}

// Get Photo Data for Form Submission
function getPhotoData() {
  if (!capturedPhotoData) return null;

  return {
    image: capturedPhotoData.imageData,
    geolocation: capturedPhotoData.geolocation,
    capturedAt: capturedPhotoData.capturedAt,
    dimensions: capturedPhotoData.dimensions,
  };
}

// Clear Photo Function
function clearPhoto() {
  const preview = document.getElementById("photo-preview");
  const cameraBtn = document.getElementById("camera-btn");
  const retakeBtn = document.getElementById("retake-btn");

  capturedPhotoData = null;
  photoGeolocation = null; // ✅ Clear location data

  if (preview) {
    preview.classList.add("hidden");
    preview.classList.remove("has-photo");
    preview.innerHTML = "";
  }

  if (cameraBtn) {
    cameraBtn.textContent = "📷 Take Photo";
    cameraBtn.style.backgroundColor = "";
  }

  if (retakeBtn) {
    retakeBtn.classList.add("hidden");
  }
}

// Make functions globally accessible
window.updateIssueStatus = updateIssueStatus;
window.showModal = showModal;
window.closeModal = closeModal;
window.sendPhoneOTP = sendPhoneOTP;
window.verifyPhoneOTP = verifyPhoneOTP;
window.resendPhoneOTP = resendPhoneOTP;
window.changePhoneNumber = changePhoneNumber;
window.showTerms = showTerms;
window.phoneLogout = phoneLogout;
window.showIssueDetailsModal = showIssueDetailsModal;
window.openLocationInMaps = openLocationInMaps;
window.LocationSearchService = LocationSearchService;
window.locationSearchService = locationSearchService;
window.findClosestLocation = findClosestLocation;
window.detectCurrentLocation = detectCurrentLocation;
window.getLocationCoordinates = getLocationCoordinates;

console.log("Location search system initialized successfully");
