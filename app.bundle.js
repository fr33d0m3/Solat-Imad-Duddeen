(() => {
  // ../../../../../../tmp/solat-pwa-xopou5kb/src/location.js
  var city = (id, nama, country, region, lat, lon, timeZone) => ({
    id,
    nama,
    country,
    region,
    lat,
    lon,
    timeZone
  });
  var PRESETS = [
    // Asia Tenggara
    city("kuala-lumpur", "Kuala Lumpur", "Malaysia", "Asia Tenggara", 3.139, 101.6869, "Asia/Kuala_Lumpur"),
    city("singapura", "Singapura", "Singapura", "Asia Tenggara", 1.352, 103.8197, "Asia/Singapore"),
    city("jakarta", "Jakarta", "Indonesia", "Asia Tenggara", -6.2, 106.81667, "Asia/Jakarta"),
    city("bandung", "Bandung", "Indonesia", "Asia Tenggara", -6.914744, 107.60981, "Asia/Jakarta"),
    city("bangkok", "Bangkok", "Thailand", "Asia Tenggara", 13.756331, 100.501765, "Asia/Bangkok"),
    city("hanoi", "Hanoi", "Vietnam", "Asia Tenggara", 21.027763, 105.83416, "Asia/Ho_Chi_Minh"),
    city("ho-chi-minh", "Ho Chi Minh City", "Vietnam", "Asia Tenggara", 10.823099, 106.629662, "Asia/Ho_Chi_Minh"),
    city("manila", "Manila", "Filipina", "Asia Tenggara", 14.599512, 120.984222, "Asia/Manila"),
    city("phnom-penh", "Phnom Penh", "Kemboja", "Asia Tenggara", 11.55662, 104.928341, "Asia/Phnom_Penh"),
    city("vientiane", "Vientiane", "Laos", "Asia Tenggara", 17.966106, 102.4978, "Asia/Vientiane"),
    // Asia Selatan dan Asia Tengah
    city("delhi", "Delhi", "India", "Asia Selatan", 28.613939, 77.209021, "Asia/Kolkata"),
    city("mumbai", "Mumbai", "India", "Asia Selatan", 19.076, 72.877656, "Asia/Kolkata"),
    city("kolkata", "Kolkata", "India", "Asia Selatan", 22.572645, 88.363895, "Asia/Kolkata"),
    city("karachi", "Karachi", "Pakistan", "Asia Selatan", 24.860966, 67.001145, "Asia/Karachi"),
    city("lahore", "Lahore", "Pakistan", "Asia Selatan", 31.54626, 74.343514, "Asia/Karachi"),
    city("dhaka", "Dhaka", "Bangladesh", "Asia Selatan", 23.810332, 90.412522, "Asia/Dhaka"),
    city("kathmandu", "Kathmandu", "Nepal", "Asia Selatan", 27.717245, 85.323959, "Asia/Kathmandu"),
    city("colombo", "Colombo", "Sri Lanka", "Asia Selatan", 6.927079, 79.861244, "Asia/Colombo"),
    city("tashkent", "Tashkent", "Uzbekistan", "Asia Tengah", 41.279667, 69.2493, "Asia/Tashkent"),
    // Asia Timur
    city("tokyo", "Tokyo", "Jepun", "Asia Timur", 35.676192, 139.650474, "Asia/Tokyo"),
    city("osaka", "Osaka", "Jepun", "Asia Timur", 34.693737, 135.502165, "Asia/Tokyo"),
    city("seoul", "Seoul", "Korea Selatan", "Asia Timur", 37.566535, 126.977969, "Asia/Seoul"),
    city("beijing", "Beijing", "China", "Asia Timur", 39.9042, 116.4074, "Asia/Shanghai"),
    city("shanghai", "Shanghai", "China", "Asia Timur", 31.230416, 121.473701, "Asia/Shanghai"),
    city("hong-kong", "Hong Kong", "Hong Kong", "Asia Timur", 22.396428, 114.109497, "Asia/Hong_Kong"),
    city("taipei", "Taipei", "Taiwan", "Asia Timur", 25.033976, 121.564498, "Asia/Taipei"),
    // Timur Tengah
    city("riyadh", "Riyadh", "", "Timur Tengah", 24.713539, 46.675385, "Asia/Riyadh"),
    city("jeddah", "Jeddah", "", "Timur Tengah", 21.48913, 39.18625, "Asia/Riyadh"),
    city("makkah", "Makkah", "", "Timur Tengah", 21.422487, 39.826168, "Asia/Riyadh"),
    city("madinah", "Madinah", "", "Timur Tengah", 24.468904, 39.612225, "Asia/Riyadh"),
    // Mosque presets requested for the offline location list.
    city("masjidil-haram", "Masjidil Haram", "", "Timur Tengah", 21.422487, 39.826168, "Asia/Riyadh"),
    // Main prayer hall reference: https://en.wikipedia.org/wiki/Al-Aqsa_Mosque
    city("masjidil-aqsa", "Masjidil Aqsa", "", "Timur Tengah", 31.77611, 35.23583, "Asia/Jerusalem"),
    city("masjid-nabawi", "Masjid Nabawi", "", "Timur Tengah", 24.468904, 39.612225, "Asia/Riyadh"),
    city("dubai", "Dubai", "UAE", "Timur Tengah", 25.20485, 55.27079, "Asia/Dubai"),
    city("abu-dhabi", "Abu Dhabi", "UAE", "Timur Tengah", 24.453659, 54.37725, "Asia/Dubai"),
    city("doha", "Doha", "Qatar", "Timur Tengah", 25.285447, 51.53093, "Asia/Qatar"),
    city("kuwait-city", "Kuwait City", "Kuwait", "Timur Tengah", 29.366528, 47.97833, "Asia/Kuwait"),
    city("manama", "Manama", "Bahrain", "Timur Tengah", 26.228516, 50.586051, "Asia/Bahrain"),
    city("muscat", "Muscat", "Oman", "Timur Tengah", 23.588058, 58.403946, "Asia/Muscat"),
    city("amman", "Amman", "Jordan", "Timur Tengah", 31.949438, 35.930359, "Asia/Amman"),
    city("beirut", "Beirut", "Lebanon", "Timur Tengah", 33.893788, 35.50184, "Asia/Beirut"),
    city("baghdad", "Baghdad", "Iraq", "Timur Tengah", 33.315241, 44.36607, "Asia/Baghdad"),
    city("tehran", "Tehran", "Iran", "Timur Tengah", 35.689198, 51.388973, "Asia/Tehran"),
    // Afrika
    city("cairo", "Kaherah", "Mesir", "Afrika", 30.04442, 31.235712, "Africa/Cairo"),
    city("alexandria", "Alexandria", "Mesir", "Afrika", 31.200526, 29.918476, "Africa/Cairo"),
    city("khartoum", "Khartoum", "Sudan", "Afrika", 15.500654, 32.539832, "Africa/Khartoum"),
    city("lagos", "Lagos", "Nigeria", "Afrika", 6.524379, 3.379206, "Africa/Lagos"),
    city("abuja", "Abuja", "Nigeria", "Afrika", 9.057273, 7.491302, "Africa/Lagos"),
    city("accra", "Accra", "Ghana", "Afrika", 5.603717, -0.162863, "Africa/Accra"),
    city("dakar", "Dakar", "Senegal", "Afrika", 14.716677, -17.467686, "Africa/Dakar"),
    city("nairobi", "Nairobi", "Kenya", "Afrika", -1.286389, 36.817223, "Africa/Nairobi"),
    city("mombasa", "Mombasa", "Kenya", "Afrika", -4.043461, 39.668198, "Africa/Nairobi"),
    city("addis-ababa", "Addis Ababa", "Ethiopia", "Afrika", 9.032, 38.764, "Africa/Addis_Ababa"),
    city("johannesburg", "Johannesburg", "Afrika Selatan", "Afrika", -26.204103, 28.054703, "Africa/Johannesburg"),
    city("cape-town", "Cape Town", "Afrika Selatan", "Afrika", -33.924869, 18.424055, "Africa/Johannesburg"),
    city("casablanca", "Casablanca", "Maghribi", "Afrika", 33.573184, -7.581464, "Africa/Casablanca"),
    city("algiers", "Algiers", "Algeria", "Afrika", 36.7536, 3.05808, "Africa/Algiers"),
    city("tunis", "Tunis", "Tunisia", "Afrika", 36.80638, 10.181764, "Africa/Tunis"),
    city("kigali", "Kigali", "Rwanda", "Afrika", -1.944198, 30.059352, "Africa/Kigali"),
    // Eropah
    city("london", "London", "United Kingdom", "Eropah", 51.507351, -0.127758, "Europe/London"),
    city("manchester", "Manchester", "United Kingdom", "Eropah", 53.480759, -2.242631, "Europe/London"),
    city("paris", "Paris", "Perancis", "Eropah", 48.856614, 2.352222, "Europe/Paris"),
    city("berlin", "Berlin", "Jerman", "Eropah", 52.520008, 13.40501, "Europe/Berlin"),
    city("madrid", "Madrid", "Sepanyol", "Eropah", 40.416775, -3.70379, "Europe/Madrid"),
    city("rome", "Rome", "Itali", "Eropah", 41.902783, 12.496366, "Europe/Rome"),
    city("amsterdam", "Amsterdam", "Belanda", "Eropah", 52.370216, 4.895168, "Europe/Amsterdam"),
    city("brussels", "Brussels", "Belgium", "Eropah", 50.85034, 4.35172, "Europe/Brussels"),
    city("vienna", "Vienna", "Austria", "Eropah", 48.208174, 16.373819, "Europe/Vienna"),
    city("stockholm", "Stockholm", "Sweden", "Eropah", 59.329323, 18.068581, "Europe/Stockholm"),
    city("oslo", "Oslo", "Norway", "Eropah", 59.913869, 10.752245, "Europe/Oslo"),
    city("copenhagen", "Copenhagen", "Denmark", "Eropah", 55.676098, 12.568337, "Europe/Copenhagen"),
    city("moscow", "Moscow", "Rusia", "Eropah", 55.75582, 37.6173, "Europe/Moscow"),
    city("kyiv", "Kyiv", "Ukraine", "Eropah", 50.4501, 30.5234, "Europe/Kyiv"),
    city("warsaw", "Warsaw", "Poland", "Eropah", 52.229676, 21.012229, "Europe/Warsaw"),
    city("athens", "Athens", "Greece", "Eropah", 37.98381, 23.727539, "Europe/Athens"),
    city("zurich", "Zurich", "Switzerland", "Eropah", 47.376887, 8.541694, "Europe/Zurich"),
    city("istanbul", "Istanbul", "Turki", "Eropah", 41.008238, 28.978359, "Europe/Istanbul"),
    city("ankara", "Ankara", "Turki", "Eropah", 39.933635, 32.85974, "Europe/Istanbul"),
    // Amerika
    city("new-york", "New York", "Amerika Syarikat", "Amerika", 40.7128, -74.006, "America/New_York"),
    city("los-angeles", "Los Angeles", "Amerika Syarikat", "Amerika", 34.052234, -118.24368, "America/Los_Angeles"),
    city("chicago", "Chicago", "Amerika Syarikat", "Amerika", 41.878114, -87.629798, "America/Chicago"),
    city("houston", "Houston", "Amerika Syarikat", "Amerika", 29.760427, -95.369804, "America/Chicago"),
    city("toronto", "Toronto", "Kanada", "Amerika", 43.65322, -79.3833, "America/Toronto"),
    city("vancouver", "Vancouver", "Kanada", "Amerika", 49.28273, -123.12075, "America/Vancouver"),
    city("montreal", "Montreal", "Kanada", "Amerika", 45.501689, -73.56725, "America/Toronto"),
    city("mexico-city", "Mexico City", "Mexico", "Amerika", 19.432608, -99.133209, "America/Mexico_City"),
    city("sao-paulo", "Sao Paulo", "Brazil", "Amerika", -23.55052, -46.633309, "America/Sao_Paulo"),
    city("rio-de-janeiro", "Rio de Janeiro", "Brazil", "Amerika", -22.906847, -43.172897, "America/Sao_Paulo"),
    city("buenos-aires", "Buenos Aires", "Argentina", "Amerika", -34.603722, -58.381592, "America/Argentina/Buenos_Aires"),
    city("lima", "Lima", "Peru", "Amerika", -12.046374, -77.042793, "America/Lima"),
    city("bogota", "Bogota", "Colombia", "Amerika", 4.710989, -74.072092, "America/Bogota"),
    city("santiago", "Santiago", "Chile", "Amerika", -33.448889, -70.669265, "America/Santiago"),
    // Oceania
    city("sydney", "Sydney", "Australia", "Oceania", -33.86882, 151.20929, "Australia/Sydney"),
    city("melbourne", "Melbourne", "Australia", "Oceania", -37.81363, 144.95533, "Australia/Melbourne"),
    city("brisbane", "Brisbane", "Australia", "Oceania", -27.46977, 153.0281, "Australia/Brisbane"),
    city("perth", "Perth", "Australia", "Oceania", -31.950527, 115.8605, "Australia/Perth"),
    city("auckland", "Auckland", "New Zealand", "Oceania", -36.848461, 174.76334, "Pacific/Auckland"),
    city("wellington", "Wellington", "New Zealand", "Oceania", -41.286637, 174.7764, "Pacific/Auckland"),
    city("suva", "Suva", "Fiji", "Oceania", -18.141358, 178.44918, "Pacific/Fiji")
  ];
  var DEFAULT_LOCATION = Object.freeze({
    presetId: "kuala-lumpur",
    nama: "Kuala Lumpur",
    lat: 3.139,
    lon: 101.6869,
    elev: null,
    timeZone: "Asia/Kuala_Lumpur"
  });
  var STORAGE_KEY = "solat-offline.location.v1";
  function validTimeZone(value) {
    if (!value || typeof value !== "string") return false;
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: value }).format();
      return true;
    } catch {
      return false;
    }
  }
  function timezoneForCoordinates(lat, lon, fallback = "UTC") {
    const latitude = Number(lat);
    const longitude = Number(lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return fallback;
    let nearest = null;
    let best = Infinity;
    for (const preset of PRESETS) {
      const dLat = preset.lat - latitude;
      const dLon = preset.lon - longitude;
      const distance = dLat * dLat + dLon * dLon;
      if (distance < best) {
        best = distance;
        nearest = preset;
      }
    }
    return (nearest == null ? void 0 : nearest.timeZone) || fallback;
  }
  function normalizeLocation(input = {}) {
    var _a, _b, _c;
    const source = input || {};
    const preset = PRESETS.find((item) => item.id === source.presetId);
    const lat = Number((_a = source.lat) != null ? _a : preset == null ? void 0 : preset.lat);
    const lon = Number((_b = source.lon) != null ? _b : preset == null ? void 0 : preset.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      throw new Error("Latitud dan longitud mesti berangka.");
    }
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      throw new Error("Koordinat tidak sah. Latitud -90 hingga 90; longitud -180 hingga 180.");
    }
    const rawElevation = source.elev;
    const elev = rawElevation === void 0 || rawElevation === null || rawElevation === "" ? (_c = preset == null ? void 0 : preset.elev) != null ? _c : null : Number(rawElevation);
    if (elev !== null && !Number.isFinite(elev)) {
      throw new Error("Elevasi mesti berangka atau dikosongkan.");
    }
    const timeZone = String(source.timeZone || (preset == null ? void 0 : preset.timeZone) || timezoneForCoordinates(lat, lon, "UTC")).trim();
    if (!validTimeZone(timeZone)) {
      throw new Error("Timezone IANA tidak sah. Semak semula, contoh: Asia/Kuala_Lumpur.");
    }
    const nama = String(source.nama || (preset == null ? void 0 : preset.nama) || "Lokasi manual").trim() || "Lokasi manual";
    return {
      presetId: (preset == null ? void 0 : preset.id) || "manual",
      nama,
      lat,
      lon,
      elev,
      timeZone
    };
  }
  function presetLocation(id) {
    const preset = PRESETS.find((item) => item.id === id);
    if (!preset) throw new Error("Bandar yang dipilih tidak dijumpai dalam data offline.");
    return normalizeLocation({ ...preset, presetId: preset.id });
  }
  function loadLocation() {
    var _a;
    try {
      const raw = (_a = globalThis.localStorage) == null ? void 0 : _a.getItem(STORAGE_KEY);
      if (!raw) return normalizeLocation(DEFAULT_LOCATION);
      return normalizeLocation(JSON.parse(raw));
    } catch {
      return normalizeLocation(DEFAULT_LOCATION);
    }
  }
  function saveLocation(location) {
    var _a;
    const normalized = normalizeLocation(location);
    try {
      (_a = globalThis.localStorage) == null ? void 0 : _a.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch {
    }
    return normalized;
  }
  var SAVED_STORAGE_KEY = "solat-offline.saved-locations.v1";
  function newSavedId() {
    var _a;
    if ((_a = globalThis.crypto) == null ? void 0 : _a.randomUUID) return globalThis.crypto.randomUUID();
    return `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
  function normalizeSavedLocation(input = {}) {
    const source = input || {};
    const nama = String(source.nama || "").trim();
    if (!nama) throw new Error("Nama lokasi sendiri diperlukan.");
    const location = normalizeLocation({
      ...source,
      presetId: void 0,
      nama
    });
    const id = String(source.id || "").trim() || newSavedId();
    return { ...location, id };
  }
  function loadSavedLocations() {
    var _a;
    try {
      const raw = (_a = globalThis.localStorage) == null ? void 0 : _a.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.flatMap((item) => {
        if (!item || typeof item.id !== "string" || !item.id.trim()) return [];
        try {
          return [normalizeSavedLocation(item)];
        } catch {
          return [];
        }
      });
    } catch {
      return [];
    }
  }
  function persistSavedLocations(locations) {
    if (!globalThis.localStorage) {
      throw new Error("Penyimpanan tempatan tidak tersedia pada peranti ini.");
    }
    try {
      globalThis.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(locations));
    } catch {
      throw new Error("Lokasi tidak dapat disimpan. Semak penyimpanan tempatan peranti.");
    }
    return locations;
  }
  function saveSavedLocation(input) {
    const location = normalizeSavedLocation(input);
    const locations = loadSavedLocations();
    const index = locations.findIndex((item) => item.id === location.id);
    if (index === -1) locations.push(location);
    else locations[index] = location;
    persistSavedLocations(locations);
    return location;
  }
  function deleteSavedLocation(id) {
    const locations = loadSavedLocations().filter((item) => item.id !== id);
    persistSavedLocations(locations);
    return locations;
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/vendor/adhan.esm.min.js
  function t(t2, e2, n2) {
    return (e2 = function(t3) {
      var e3 = function(t4, e4) {
        if ("object" != typeof t4 || !t4) return t4;
        var n3 = t4[Symbol.toPrimitive];
        if (void 0 !== n3) {
          var r2 = n3.call(t4, e4);
          if ("object" != typeof r2) return r2;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return ("string" === e4 ? String : Number)(t4);
      }(t3, "string");
      return "symbol" == typeof e3 ? e3 : e3 + "";
    }(e2)) in t2 ? Object.defineProperty(t2, e2, { value: n2, enumerable: true, configurable: true, writable: true }) : t2[e2] = n2, t2;
  }
  function e(t2, e2) {
    var n2 = Object.keys(t2);
    if (Object.getOwnPropertySymbols) {
      var r2 = Object.getOwnPropertySymbols(t2);
      e2 && (r2 = r2.filter(function(e3) {
        return Object.getOwnPropertyDescriptor(t2, e3).enumerable;
      })), n2.push.apply(n2, r2);
    }
    return n2;
  }
  function n(n2) {
    for (var r2 = 1; r2 < arguments.length; r2++) {
      var a2 = null != arguments[r2] ? arguments[r2] : {};
      r2 % 2 ? e(Object(a2), true).forEach(function(e2) {
        t(n2, e2, a2[e2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n2, Object.getOwnPropertyDescriptors(a2)) : e(Object(a2)).forEach(function(t2) {
        Object.defineProperty(n2, t2, Object.getOwnPropertyDescriptor(a2, t2));
      });
    }
    return n2;
  }
  var r = { Shafi: "shafi", Hanafi: "hanafi" };
  var a = { MiddleOfTheNight: "middleofthenight", SeventhOfTheNight: "seventhofthenight", TwilightAngle: "twilightangle", recommended: (t2) => t2.latitude > 48 ? a.SeventhOfTheNight : a.MiddleOfTheNight };
  var i = class {
    constructor(t2, e2) {
      this.latitude = t2, this.longitude = e2;
    }
  };
  var s = { Nearest: "nearest", Up: "up", None: "none" };
  function o(t2, e2) {
    const n2 = t2.getFullYear(), r2 = t2.getMonth(), a2 = t2.getDate() + e2, i2 = t2.getHours(), s2 = t2.getMinutes(), o2 = t2.getSeconds();
    return new Date(n2, r2, a2, i2, s2, o2);
  }
  function h(t2, e2) {
    return u(t2, 60 * e2);
  }
  function u(t2, e2) {
    return new Date(t2.getTime() + 1e3 * e2);
  }
  function l(t2) {
    let e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s.Nearest;
    const n2 = t2.getUTCSeconds();
    let r2 = n2 >= 30 ? 60 - n2 : -1 * n2;
    return e2 === s.Up ? r2 = 60 - n2 : e2 === s.None && (r2 = 0), u(t2, r2);
  }
  function c(t2) {
    return t2 % 4 == 0 && (t2 % 100 != 0 || t2 % 400 == 0);
  }
  function d(t2) {
    let e2 = 0;
    const n2 = [31, c(t2.getFullYear()) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    for (let r2 = 0; r2 < t2.getMonth(); r2++) e2 += n2[r2];
    return e2 += t2.getDate(), e2;
  }
  function g(t2) {
    return t2 instanceof Date && !isNaN(t2.valueOf());
  }
  function m(t2) {
    return t2 * Math.PI / 180;
  }
  function M(t2) {
    return 180 * t2 / Math.PI;
  }
  function f(t2, e2) {
    return t2 - e2 * Math.floor(t2 / e2);
  }
  function b(t2) {
    return f(t2, 360);
  }
  var p = { General: "general", Ahmer: "ahmer", Abyad: "abyad" };
  var w = { meanSolarLongitude(t2) {
    const e2 = t2;
    return b(280.4664567 + 36000.76983 * e2 + 3032e-7 * Math.pow(e2, 2));
  }, meanLunarLongitude: (t2) => b(218.3165 + 481267.8813 * t2), ascendingLunarNodeLongitude(t2) {
    const e2 = t2;
    return b(125.04452 - 1934.136261 * e2 + 20708e-7 * Math.pow(e2, 2) + Math.pow(e2, 3) / 45e4);
  }, meanSolarAnomaly(t2) {
    const e2 = t2;
    return b(357.52911 + 35999.05029 * e2 - 1537e-7 * Math.pow(e2, 2));
  }, solarEquationOfTheCenter(t2, e2) {
    const n2 = t2, r2 = m(e2);
    return (1.914602 - 4817e-6 * n2 - 14e-6 * Math.pow(n2, 2)) * Math.sin(r2) + (0.019993 - 101e-6 * n2) * Math.sin(2 * r2) + 289e-6 * Math.sin(3 * r2);
  }, apparentSolarLongitude(t2, e2) {
    const n2 = t2, r2 = 125.04 - 1934.136 * n2;
    return b(e2 + w.solarEquationOfTheCenter(n2, w.meanSolarAnomaly(n2)) - 569e-5 - 478e-5 * Math.sin(m(r2)));
  }, meanObliquityOfTheEcliptic(t2) {
    const e2 = t2;
    return 23.439291 - 0.013004167 * e2 - 1639e-10 * Math.pow(e2, 2) + 5036e-10 * Math.pow(e2, 3);
  }, apparentObliquityOfTheEcliptic(t2, e2) {
    const n2 = 125.04 - 1934.136 * t2;
    return e2 + 256e-5 * Math.cos(m(n2));
  }, meanSiderealTime(t2) {
    const e2 = t2;
    return b(280.46061837 + 360.98564736629 * (36525 * e2 + 2451545 - 2451545) + 387933e-9 * Math.pow(e2, 2) - Math.pow(e2, 3) / 3871e4);
  }, nutationInLongitude(t2, e2, n2, r2) {
    const a2 = e2, i2 = n2, s2 = r2;
    return -17.2 / 3600 * Math.sin(m(s2)) - 1.32 / 3600 * Math.sin(2 * m(a2)) - 0.23 / 3600 * Math.sin(2 * m(i2)) + 0.21 / 3600 * Math.sin(2 * m(s2));
  }, nutationInObliquity(t2, e2, n2, r2) {
    const a2 = e2, i2 = n2, s2 = r2;
    return 9.2 / 3600 * Math.cos(m(s2)) + 0.57 / 3600 * Math.cos(2 * m(a2)) + 0.1 / 3600 * Math.cos(2 * m(i2)) - 0.09 / 3600 * Math.cos(2 * m(s2));
  }, altitudeOfCelestialBody(t2, e2, n2) {
    const r2 = t2, a2 = e2, i2 = n2, s2 = Math.sin(m(r2)) * Math.sin(m(a2)), o2 = Math.cos(m(r2)) * Math.cos(m(a2)) * Math.cos(m(i2));
    return M(Math.asin(s2 + o2));
  }, approximateTransit(t2, e2, n2) {
    const r2 = t2, a2 = f((n2 + -1 * r2 - e2) / 360, 1), i2 = f((12 - r2 / 15) / 24, 1);
    return a2 - i2 > 0.5 ? a2 - 1 : i2 - a2 > 0.5 ? a2 + 1 : a2;
  }, correctedTransit(t2, e2, n2, r2, a2, i2) {
    const s2 = t2, o2 = r2, h2 = a2, u2 = i2, l2 = -1 * e2, c2 = b(n2 + 360.985647 * s2), d2 = b(w.interpolateAngles(o2, h2, u2, s2));
    var g2;
    return 24 * (s2 + ((g2 = c2 - l2 - d2) >= -180 && g2 <= 180 ? g2 : g2 - 360 * Math.round(g2 / 360)) / -360);
  }, correctedHourAngle(t2, e2, n2, r2, a2, i2, s2, o2, h2, u2, l2) {
    const c2 = t2, d2 = e2, g2 = a2, f2 = i2, p2 = s2, A2 = o2, j2 = h2, S2 = u2, T2 = l2, v2 = -1 * n2.longitude, D2 = Math.sin(m(d2)) - Math.sin(m(n2.latitude)) * Math.sin(m(j2)), y2 = Math.cos(m(n2.latitude)) * Math.cos(m(j2)), O2 = M(Math.acos(D2 / y2)), N2 = r2 ? c2 + O2 / 360 : c2 - O2 / 360, P2 = b(g2 + 360.985647 * N2), F2 = b(w.interpolateAngles(f2, p2, A2, N2)), L2 = w.interpolate(j2, S2, T2, N2), Y = P2 - v2 - F2;
    return 24 * (N2 + (w.altitudeOfCelestialBody(n2.latitude, L2, Y) - d2) / (360 * Math.cos(m(L2)) * Math.cos(m(n2.latitude)) * Math.sin(m(Y))));
  }, interpolate(t2, e2, n2, r2) {
    const a2 = t2 - e2, i2 = n2 - t2;
    return t2 + r2 / 2 * (a2 + i2 + r2 * (i2 - a2));
  }, interpolateAngles(t2, e2, n2, r2) {
    const a2 = b(t2 - e2), i2 = b(n2 - t2);
    return t2 + r2 / 2 * (a2 + i2 + r2 * (i2 - a2));
  }, julianDay(t2, e2, n2) {
    let r2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const a2 = Math.trunc, i2 = a2(e2 > 2 ? t2 : t2 - 1), s2 = a2(e2 > 2 ? e2 : e2 + 12), o2 = n2 + r2 / 24, h2 = a2(i2 / 100), u2 = a2(2 - h2 + a2(h2 / 4));
    return a2(365.25 * (i2 + 4716)) + a2(30.6001 * (s2 + 1)) + o2 + u2 - 1524.5;
  }, julianCentury: (t2) => (t2 - 2451545) / 36525, seasonAdjustedMorningTwilight(t2, e2, n2, r2) {
    const a2 = 75 + 28.65 / 55 * Math.abs(t2), i2 = 75 + 19.44 / 55 * Math.abs(t2), s2 = 75 + 32.74 / 55 * Math.abs(t2), o2 = 75 + 48.1 / 55 * Math.abs(t2), h2 = function() {
      const r3 = w.daysSinceSolstice(e2, n2, t2);
      return r3 < 91 ? a2 + (i2 - a2) / 91 * r3 : r3 < 137 ? i2 + (s2 - i2) / 46 * (r3 - 91) : r3 < 183 ? s2 + (o2 - s2) / 46 * (r3 - 137) : r3 < 229 ? o2 + (s2 - o2) / 46 * (r3 - 183) : r3 < 275 ? s2 + (i2 - s2) / 46 * (r3 - 229) : i2 + (a2 - i2) / 91 * (r3 - 275);
    }();
    return u(r2, Math.round(-60 * h2));
  }, seasonAdjustedEveningTwilight(t2, e2, n2, r2, a2) {
    let i2, s2, o2, h2;
    a2 === p.Ahmer ? (i2 = 62 + 17.4 / 55 * Math.abs(t2), s2 = 62 - 7.16 / 55 * Math.abs(t2), o2 = 62 + 5.12 / 55 * Math.abs(t2), h2 = 62 + 19.44 / 55 * Math.abs(t2)) : a2 === p.Abyad ? (i2 = 75 + 25.6 / 55 * Math.abs(t2), s2 = 75 + 7.16 / 55 * Math.abs(t2), o2 = 75 + 36.84 / 55 * Math.abs(t2), h2 = 75 + 1.488 * Math.abs(t2)) : (i2 = 75 + 25.6 / 55 * Math.abs(t2), s2 = 75 + 2.05 / 55 * Math.abs(t2), o2 = 75 - 9.21 / 55 * Math.abs(t2), h2 = 75 + 6.14 / 55 * Math.abs(t2));
    const l2 = function() {
      const r3 = w.daysSinceSolstice(e2, n2, t2);
      return r3 < 91 ? i2 + (s2 - i2) / 91 * r3 : r3 < 137 ? s2 + (o2 - s2) / 46 * (r3 - 91) : r3 < 183 ? o2 + (h2 - o2) / 46 * (r3 - 137) : r3 < 229 ? h2 + (o2 - h2) / 46 * (r3 - 183) : r3 < 275 ? o2 + (s2 - o2) / 46 * (r3 - 229) : s2 + (i2 - s2) / 91 * (r3 - 275);
    }();
    return u(r2, Math.round(60 * l2));
  }, daysSinceSolstice(t2, e2, n2) {
    let r2;
    const a2 = c(e2) ? 173 : 172, i2 = c(e2) ? 366 : 365;
    return n2 >= 0 ? (r2 = t2 + 10, r2 >= i2 && (r2 -= i2)) : (r2 = t2 - a2, r2 < 0 && (r2 += i2)), r2;
  } };
  var A = class {
    constructor(t2) {
      const e2 = w.julianCentury(t2), n2 = w.meanSolarLongitude(e2), r2 = w.meanLunarLongitude(e2), a2 = w.ascendingLunarNodeLongitude(e2), i2 = m(w.apparentSolarLongitude(e2, n2)), s2 = w.meanSiderealTime(e2), o2 = w.nutationInLongitude(e2, n2, r2, a2), h2 = w.nutationInObliquity(e2, n2, r2, a2), u2 = w.meanObliquityOfTheEcliptic(e2), l2 = m(w.apparentObliquityOfTheEcliptic(e2, u2));
      this.declination = M(Math.asin(Math.sin(l2) * Math.sin(i2))), this.rightAscension = b(M(Math.atan2(Math.cos(l2) * Math.sin(i2), Math.cos(i2)))), this.apparentSiderealTime = s2 + 3600 * o2 * Math.cos(m(u2 + h2)) / 3600;
    }
  };
  var j = class {
    constructor(t2, e2) {
      const n2 = w.julianDay(t2.getFullYear(), t2.getMonth() + 1, t2.getDate(), 0);
      this.observer = e2, this.solar = new A(n2), this.prevSolar = new A(n2 - 1), this.nextSolar = new A(n2 + 1);
      const r2 = w.approximateTransit(e2.longitude, this.solar.apparentSiderealTime, this.solar.rightAscension), a2 = -50 / 60;
      this.approxTransit = r2, this.transit = w.correctedTransit(r2, e2.longitude, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension), this.sunrise = w.correctedHourAngle(r2, a2, e2, false, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension, this.solar.declination, this.prevSolar.declination, this.nextSolar.declination), this.sunset = w.correctedHourAngle(r2, a2, e2, true, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension, this.solar.declination, this.prevSolar.declination, this.nextSolar.declination);
    }
    hourAngle(t2, e2) {
      return w.correctedHourAngle(this.approxTransit, t2, this.observer, e2, this.solar.apparentSiderealTime, this.solar.rightAscension, this.prevSolar.rightAscension, this.nextSolar.rightAscension, this.solar.declination, this.prevSolar.declination, this.nextSolar.declination);
    }
    afternoon(t2) {
      const e2 = Math.abs(this.observer.latitude - this.solar.declination), n2 = t2 + Math.tan(m(e2)), r2 = M(Math.atan(1 / n2));
      return this.hourAngle(r2, true);
    }
  };
  var S = { AqrabBalad: "AqrabBalad", AqrabYaum: "AqrabYaum", Unresolved: "Unresolved" };
  var T = (t2) => !isNaN(t2.sunrise) && !isNaN(t2.sunset);
  var v = function(t2, e2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, r2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
    if (n2 > Math.ceil(182.5)) return null;
    const a2 = new Date(e2.getTime());
    a2.setDate(a2.getDate() + r2 * n2);
    const i2 = o(a2, 1), s2 = new j(a2, t2), h2 = new j(i2, t2);
    return T(s2) && T(h2) ? { date: e2, tomorrow: i2, coordinates: t2, solarTime: s2, tomorrowSolarTime: h2 } : v(t2, e2, n2 + (r2 > 0 ? 0 : 1), -r2);
  };
  var D = (t2, e2, r2) => {
    const a2 = new j(e2, n(n({}, t2), {}, { latitude: r2 })), s2 = o(e2, 1), h2 = new j(s2, n(n({}, t2), {}, { latitude: r2 }));
    return T(a2) && T(h2) ? { date: e2, tomorrow: s2, coordinates: new i(r2, t2.longitude), solarTime: a2, tomorrowSolarTime: h2 } : Math.abs(r2) >= 65 ? D(t2, e2, r2 - 0.5 * Math.sign(r2)) : null;
  };
  var y = class {
    constructor(e2) {
      let n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, i2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0, h2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      t(this, "madhab", r.Shafi), t(this, "highLatitudeRule", a.MiddleOfTheNight), t(this, "adjustments", { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }), t(this, "methodAdjustments", { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }), t(this, "polarCircleResolution", S.Unresolved), t(this, "rounding", s.Nearest), t(this, "shafaq", p.General), this.method = e2, this.fajrAngle = n2, this.ishaAngle = i2, this.ishaInterval = o2, this.maghribAngle = h2, null === this.method && (this.method = "Other");
    }
    nightPortions() {
      switch (this.highLatitudeRule) {
        case a.MiddleOfTheNight:
          return { fajr: 0.5, isha: 0.5 };
        case a.SeventhOfTheNight:
          return { fajr: 1 / 7, isha: 1 / 7 };
        case a.TwilightAngle:
          return { fajr: this.fajrAngle / 60, isha: this.ishaAngle / 60 };
        default:
          throw "Invalid high latitude rule found when attempting to compute night portions: ".concat(this.highLatitudeRule);
      }
    }
  };
  var O = { MuslimWorldLeague() {
    const t2 = new y("MuslimWorldLeague", 18, 17);
    return t2.methodAdjustments.dhuhr = 1, t2;
  }, Egyptian() {
    const t2 = new y("Egyptian", 19.5, 17.5);
    return t2.methodAdjustments.dhuhr = 1, t2;
  }, Karachi() {
    const t2 = new y("Karachi", 18, 18);
    return t2.methodAdjustments.dhuhr = 1, t2;
  }, UmmAlQura: () => new y("UmmAlQura", 18.5, 0, 90), Dubai() {
    const t2 = new y("Dubai", 18.2, 18.2);
    return t2.methodAdjustments = n(n({}, t2.methodAdjustments), {}, { sunrise: -3, dhuhr: 3, asr: 3, maghrib: 3 }), t2;
  }, MoonsightingCommittee() {
    const t2 = new y("MoonsightingCommittee", 18, 18);
    return t2.methodAdjustments = n(n({}, t2.methodAdjustments), {}, { dhuhr: 5, maghrib: 3 }), t2;
  }, NorthAmerica() {
    const t2 = new y("NorthAmerica", 15, 15);
    return t2.methodAdjustments.dhuhr = 1, t2;
  }, Kuwait: () => new y("Kuwait", 18, 17.5), Qatar: () => new y("Qatar", 18, 0, 90), Singapore() {
    const t2 = new y("Singapore", 20, 18);
    return t2.methodAdjustments.dhuhr = 1, t2.rounding = s.Up, t2;
  }, Tehran: () => new y("Tehran", 17.7, 14, 0, 4.5), Turkey() {
    const t2 = new y("Turkey", 18, 17);
    return t2.methodAdjustments = n(n({}, t2.methodAdjustments), {}, { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 }), t2;
  }, Other: () => new y("Other", 0, 0) };
  var N = { Fajr: "fajr", Sunrise: "sunrise", Dhuhr: "dhuhr", Asr: "asr", Maghrib: "maghrib", Isha: "isha", None: "none" };
  var P = class {
    constructor(t2) {
      return this.hours = Math.floor(t2), this.minutes = Math.floor(60 * (t2 - this.hours)), this.seconds = Math.floor(60 * (t2 - (this.hours + this.minutes / 60)) * 60), this;
    }
    utcDate(t2, e2, n2) {
      return new Date(Date.UTC(t2, e2, n2, this.hours, this.minutes, this.seconds));
    }
  };
  var F = class {
    constructor(t2, e2, n2) {
      this.coordinates = t2, this.date = e2, this.calculationParameters = n2;
      let a2, i2, s2, c2, m2, M2, f2, b2, p2 = new j(e2, t2);
      s2 = new P(p2.transit).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate()), i2 = new P(p2.sunrise).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate()), m2 = new P(p2.sunset).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate());
      const A2 = o(e2, 1);
      let T2 = new j(A2, t2);
      const y2 = n2.polarCircleResolution;
      if ((!g(i2) || !g(m2) || isNaN(T2.sunrise)) && y2 !== S.Unresolved) {
        const n3 = ((t3, e3, n4) => {
          const r3 = { date: e3, tomorrow: o(e3, 1), coordinates: n4, solarTime: new j(e3, n4), tomorrowSolarTime: new j(o(e3, 1), n4) };
          switch (t3) {
            case S.AqrabYaum:
              return v(n4, e3) || r3;
            case S.AqrabBalad: {
              const t4 = n4.latitude;
              return D(n4, e3, t4 - 0.5 * Math.sign(t4)) || r3;
            }
            default:
              return r3;
          }
        })(y2, e2, t2);
        p2 = n3.solarTime, T2 = n3.tomorrowSolarTime;
        const r2 = [e2.getFullYear(), e2.getMonth(), e2.getDate()];
        s2 = new P(p2.transit).utcDate(...r2), i2 = new P(p2.sunrise).utcDate(...r2), m2 = new P(p2.sunset).utcDate(...r2);
      }
      c2 = new P(p2.afternoon(function(t3) {
        switch (t3) {
          case r.Shafi:
            return 1;
          case r.Hanafi:
            return 2;
          default:
            throw "Invalid Madhab";
        }
      }(n2.madhab))).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate());
      const O2 = new P(T2.sunrise).utcDate(A2.getFullYear(), A2.getMonth(), A2.getDate()), N2 = (Number(O2) - Number(m2)) / 1e3;
      a2 = new P(p2.hourAngle(-1 * n2.fajrAngle, false)).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate()), "MoonsightingCommittee" === n2.method && t2.latitude >= 55 && (b2 = N2 / 7, a2 = u(i2, -b2));
      const F2 = function() {
        if ("MoonsightingCommittee" === n2.method) return w.seasonAdjustedMorningTwilight(t2.latitude, d(e2), e2.getFullYear(), i2);
        {
          const t3 = n2.nightPortions().fajr;
          return b2 = t3 * N2, u(i2, -b2);
        }
      }();
      if ((isNaN(a2.getTime()) || F2 > a2) && (a2 = F2), n2.ishaInterval > 0) f2 = h(m2, n2.ishaInterval);
      else {
        f2 = new P(p2.hourAngle(-1 * n2.ishaAngle, true)).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate()), "MoonsightingCommittee" === n2.method && t2.latitude >= 55 && (b2 = N2 / 7, f2 = u(m2, b2));
        const r2 = function() {
          if ("MoonsightingCommittee" === n2.method) return w.seasonAdjustedEveningTwilight(t2.latitude, d(e2), e2.getFullYear(), m2, n2.shafaq);
          {
            const t3 = n2.nightPortions().isha;
            return b2 = t3 * N2, u(m2, b2);
          }
        }();
        (isNaN(f2.getTime()) || r2 < f2) && (f2 = r2);
      }
      if (M2 = m2, n2.maghribAngle) {
        const t3 = new P(p2.hourAngle(-1 * n2.maghribAngle, true)).utcDate(e2.getFullYear(), e2.getMonth(), e2.getDate());
        m2 < t3 && f2 > t3 && (M2 = t3);
      }
      const L2 = (n2.adjustments.fajr || 0) + (n2.methodAdjustments.fajr || 0), Y = (n2.adjustments.sunrise || 0) + (n2.methodAdjustments.sunrise || 0), q = (n2.adjustments.dhuhr || 0) + (n2.methodAdjustments.dhuhr || 0), C = (n2.adjustments.asr || 0) + (n2.methodAdjustments.asr || 0), I = (n2.adjustments.maghrib || 0) + (n2.methodAdjustments.maghrib || 0), x = (n2.adjustments.isha || 0) + (n2.methodAdjustments.isha || 0);
      this.fajr = l(h(a2, L2), n2.rounding), this.sunrise = l(h(i2, Y), n2.rounding), this.dhuhr = l(h(s2, q), n2.rounding), this.asr = l(h(c2, C), n2.rounding), this.sunset = l(m2, n2.rounding), this.maghrib = l(h(M2, I), n2.rounding), this.isha = l(h(f2, x), n2.rounding);
    }
    timeForPrayer(t2) {
      return t2 === N.Fajr ? this.fajr : t2 === N.Sunrise ? this.sunrise : t2 === N.Dhuhr ? this.dhuhr : t2 === N.Asr ? this.asr : t2 === N.Maghrib ? this.maghrib : t2 === N.Isha ? this.isha : null;
    }
    currentPrayer() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : /* @__PURE__ */ new Date();
      return t2 >= this.isha ? N.Isha : t2 >= this.maghrib ? N.Maghrib : t2 >= this.asr ? N.Asr : t2 >= this.dhuhr ? N.Dhuhr : t2 >= this.sunrise ? N.Sunrise : t2 >= this.fajr ? N.Fajr : N.None;
    }
    nextPrayer() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : /* @__PURE__ */ new Date();
      return t2 >= this.isha ? N.None : t2 >= this.maghrib ? N.Isha : t2 >= this.asr ? N.Maghrib : t2 >= this.dhuhr ? N.Asr : t2 >= this.sunrise ? N.Dhuhr : t2 >= this.fajr ? N.Sunrise : N.Fajr;
    }
  };
  function L(t2) {
    const e2 = new i(21.4225241, 39.8261818), n2 = Math.sin(m(e2.longitude) - m(t2.longitude)), r2 = Math.cos(m(t2.latitude)) * Math.tan(m(e2.latitude)), a2 = Math.sin(m(t2.latitude)) * Math.cos(m(e2.longitude) - m(t2.longitude));
    return b(M(Math.atan2(n2, r2 - a2)));
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/time.js
  function partsFor(date, timeZone, options) {
    return new Intl.DateTimeFormat("en-GB", { timeZone, ...options }).formatToParts(date);
  }
  function part(parts, type) {
    var _a;
    return (_a = parts.find((item) => item.type === type)) == null ? void 0 : _a.value;
  }
  function todayStringInZone(timeZone = "UTC") {
    const parts = partsFor(/* @__PURE__ */ new Date(), timeZone, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });
    return `${part(parts, "year")}-${part(parts, "month")}-${part(parts, "day")}`;
  }
  function formatTimeInZone(value, timeZone) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "\u2014";
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(date);
  }
  function formatDateInZone(value, timeZone) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    const parts = partsFor(date, timeZone, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });
    return `${part(parts, "day")}/${part(parts, "month")}/${part(parts, "year")}`;
  }
  function timeStringInZone(value = /* @__PURE__ */ new Date(), timeZone = "UTC") {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) throw new Error("Tarikh/masa tidak sah.");
    const parts = partsFor(date, timeZone, {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    const hour = part(parts, "hour") === "24" ? "00" : part(parts, "hour");
    return `${hour}:${part(parts, "minute")}`;
  }
  function numericParts(parts) {
    const values = {};
    for (const type of ["year", "month", "day", "hour", "minute", "second"]) {
      values[type] = Number(part(parts, type));
    }
    if (values.hour === 24) values.hour = 0;
    return values;
  }
  function utcFromParts(values) {
    return Date.UTC(
      values.year,
      values.month - 1,
      values.day,
      values.hour,
      values.minute,
      values.second || 0
    );
  }
  function sameLocalTime(timestamp, timeZone, expected) {
    const actual = numericParts(partsFor(new Date(timestamp), timeZone, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }));
    return ["year", "month", "day", "hour", "minute", "second"].every((key) => actual[key] === expected[key]);
  }
  function zonedDateTimeToUtc(dateString, timeString, timeZone = "UTC") {
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateString || ""));
    const timeMatch = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(String(timeString || ""));
    if (!dateMatch || !timeMatch) throw new Error("Gunakan tarikh YYYY-MM-DD dan masa HH:MM.");
    const expected = {
      year: Number(dateMatch[1]),
      month: Number(dateMatch[2]),
      day: Number(dateMatch[3]),
      hour: Number(timeMatch[1]),
      minute: Number(timeMatch[2]),
      second: Number(timeMatch[3] || 0)
    };
    const calendarCheck = new Date(Date.UTC(expected.year, expected.month - 1, expected.day));
    if (expected.month < 1 || expected.month > 12 || expected.day < 1 || expected.day > 31 || expected.hour > 23 || expected.minute > 59 || expected.second > 59 || calendarCheck.getUTCFullYear() !== expected.year || calendarCheck.getUTCMonth() + 1 !== expected.month || calendarCheck.getUTCDate() !== expected.day) {
      throw new Error("Tarikh atau masa tempatan tidak sah.");
    }
    const localAsUtc = utcFromParts(expected);
    const day = 24 * 60 * 60 * 1e3;
    const offsets = /* @__PURE__ */ new Set();
    for (const delta of [-2 * day, -day, 0, day, 2 * day]) {
      const timestamp = localAsUtc + delta;
      const actual = numericParts(partsFor(new Date(timestamp), timeZone, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      }));
      offsets.add(utcFromParts(actual) - timestamp);
    }
    const candidates = [...offsets].map((offset) => localAsUtc - offset).filter((timestamp) => sameLocalTime(timestamp, timeZone, expected)).sort((a2, b2) => a2 - b2);
    if (!candidates.length) {
      throw new Error("Masa tempatan tidak wujud pada timezone ini (mungkin jurang DST). Semak tarikh/masa.");
    }
    return new Date(candidates[0]);
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/prayer.js
  var DEFAULT_METHOD = "singapore";
  var PRAYER_LABELS = Object.freeze({
    fajr: "Fajr",
    sunrise: "Syuruk",
    dhuhr: "Zohor",
    asr: "Asar",
    maghrib: "Maghrib",
    isha: "Isyak"
  });
  var METHOD_DEFINITIONS = [
    { id: "singapore", label: "Singapura / Malaysia / Indonesia (20\xB0/18\xB0)", create: O.Singapore },
    { id: "muslim-world-league", label: "Muslim World League (18\xB0/17\xB0)", create: O.MuslimWorldLeague },
    { id: "egyptian", label: "Mesir (19.5\xB0/17.5\xB0)", create: O.Egyptian },
    { id: "karachi", label: "Karachi (18\xB0/18\xB0)", create: O.Karachi },
    { id: "umm-al-qura", label: "Umm al-Qura (18.5\xB0, Isyak +90 min)", create: O.UmmAlQura },
    { id: "dubai", label: "Dubai (18.2\xB0/18.2\xB0)", create: O.Dubai },
    { id: "qatar", label: "Qatar (18\xB0, Isyak +90 min)", create: O.Qatar },
    { id: "kuwait", label: "Kuwait (18\xB0/17.5\xB0)", create: O.Kuwait },
    { id: "turkey", label: "Turki / Diyanet (anggaran)", create: O.Turkey },
    { id: "tehran", label: "Tehran (17.7\xB0/14\xB0, Maghrib 4.5\xB0)", create: O.Tehran },
    { id: "north-america", label: "Amerika Utara / ISNA (15\xB0/15\xB0)", create: O.NorthAmerica },
    { id: "moonsighting", label: "Moonsighting Committee (18\xB0/18\xB0)", create: O.MoonsightingCommittee },
    { id: "custom", label: "Custom / sudut sendiri", create: O.Other }
  ];
  var METHODS = METHOD_DEFINITIONS.map(({ id, label }) => ({ id, label }));
  var HIGH_LATITUDE_RULES = {
    middleofthenight: a.MiddleOfTheNight,
    seventhofthenight: a.SeventhOfTheNight,
    twilightangle: a.TwilightAngle
  };
  var POLAR_RULES = {
    Unresolved: S.Unresolved,
    AqrabYaum: S.AqrabYaum,
    AqrabBalad: S.AqrabBalad
  };
  var ROUNDING_RULES = {
    nearest: s.Nearest,
    up: s.Up,
    none: s.None
  };
  function numberValue(value, fallback, label) {
    if (value === void 0 || value === null || value === "") return fallback;
    const number = Number(value);
    if (!Number.isFinite(number)) throw new Error(`${label} mesti berangka.`);
    return number;
  }
  function dateForCalculation(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    if (!match) throw new Error("Tarikh Gregorian tidak sah.");
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(year, month - 1, day, 12, 0, 0, 0);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      throw new Error("Tarikh Gregorian tidak sah.");
    }
    return date;
  }
  function validDate(value) {
    return value instanceof Date && !Number.isNaN(value.getTime());
  }
  function prayerItem(key, value, timeZone) {
    const valid = validDate(value);
    const iso = valid ? value.toISOString() : null;
    return {
      key,
      label: PRAYER_LABELS[key],
      time: valid ? formatTimeInZone(value, timeZone) : "\u2014",
      instant: iso,
      iso,
      localDate: valid ? formatDateInZone(value, timeZone) : "Tiada waktu \u2014 semak rule"
    };
  }
  function calculatePrayerTimes(options) {
    const location = normalizeLocation(options == null ? void 0 : options.location);
    const definition = METHOD_DEFINITIONS.find((item) => item.id === ((options == null ? void 0 : options.methodId) || DEFAULT_METHOD));
    if (!definition) throw new Error("Method pengiraan tidak dijumpai.");
    const params = definition.create();
    if (definition.id === "custom") {
      params.fajrAngle = numberValue(options.fajrAngle, 18, "Sudut Fajr");
      params.ishaAngle = numberValue(options.ishaAngle, 17, "Sudut Isyak");
      params.ishaInterval = numberValue(options.ishaInterval, 0, "Isha interval");
      if (params.fajrAngle < 0 || params.fajrAngle > 90 || params.ishaAngle < 0 || params.ishaAngle > 90) {
        throw new Error("Sudut Fajr/Isyak mesti antara 0 dan 90 darjah.");
      }
      if (params.ishaInterval < 0 || params.ishaInterval > 240) {
        throw new Error("Isha interval mesti antara 0 dan 240 minit.");
      }
    }
    params.madhab = (options == null ? void 0 : options.madhab) === "hanafi" ? r.Hanafi : r.Shafi;
    const highLatitudeRule = HIGH_LATITUDE_RULES[(options == null ? void 0 : options.highLatitudeRule) || "middleofthenight"];
    if (!highLatitudeRule) throw new Error("Rule latitude tinggi tidak sah.");
    params.highLatitudeRule = highLatitudeRule;
    const polarRule = POLAR_RULES[(options == null ? void 0 : options.polarCircleResolution) || "Unresolved"];
    if (!polarRule) throw new Error("Polar circle resolution tidak sah.");
    params.polarCircleResolution = polarRule;
    if (options == null ? void 0 : options.rounding) {
      const rounding = ROUNDING_RULES[options.rounding];
      if (!rounding) throw new Error("Pilihan pembundaran tidak sah.");
      params.rounding = rounding;
    }
    params.adjustments = Object.fromEntries(
      Object.keys(PRAYER_LABELS).map((key) => {
        var _a;
        return [key, numberValue((_a = options == null ? void 0 : options.adjustments) == null ? void 0 : _a[key], 0, `Pelarasan ${key}`)];
      })
    );
    const coordinates = new i(location.lat, location.lon);
    const times = new F(coordinates, dateForCalculation(options == null ? void 0 : options.date), params);
    const qibla = L(coordinates);
    return {
      location,
      date: options.date,
      method: { id: definition.id, label: definition.label },
      engine: "adhan 4.4.6",
      qibla,
      times: [
        prayerItem("fajr", times.fajr, location.timeZone),
        prayerItem("sunrise", times.sunrise, location.timeZone),
        prayerItem("dhuhr", times.dhuhr, location.timeZone),
        prayerItem("asr", times.asr, location.timeZone),
        prayerItem("maghrib", times.maghrib, location.timeZone),
        prayerItem("isha", times.isha, location.timeZone)
      ],
      disclaimer: "Hisab astronomi/anggaran pada peranti. Semak jadual rasmi JAKIM atau masjid tempatan sebelum digunakan."
    };
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/star-data.js
  var BURUJ_12 = [
    {
      "id": "aries",
      "traditional": "Al-Hamal",
      "modern": "Aries",
      "malay": "Kambing Jantan",
      "iau": "Ari",
      "starId": "star-hamal",
      "variants": "Hamal"
    },
    {
      "id": "taurus",
      "traditional": "Al-Tsaur",
      "modern": "Taurus",
      "malay": "Lembu",
      "iau": "Tau",
      "starId": "star-aldebaran",
      "variants": "Tsaur/Tsur/Thawr"
    },
    {
      "id": "gemini",
      "traditional": "Al-Jauza\u2019",
      "modern": "Gemini",
      "malay": "Kembar",
      "iau": "Gem",
      "starId": "star-pollux",
      "variants": "Jauza/Jauza\u2019"
    },
    {
      "id": "cancer",
      "traditional": "Al-Sarathan",
      "modern": "Cancer",
      "malay": "Ketam",
      "iau": "Cnc",
      "starId": "star-tarf",
      "variants": "Sarathan/Sarthan/Sirton"
    },
    {
      "id": "leo",
      "traditional": "Al-Asad",
      "modern": "Leo",
      "malay": "Singa",
      "iau": "Leo",
      "starId": "star-regulus",
      "variants": "Asad"
    },
    {
      "id": "virgo",
      "traditional": "Al-Sunbulah",
      "modern": "Virgo",
      "malay": "Perawan",
      "iau": "Vir",
      "starId": "star-spica",
      "variants": "Sunbulah/Sanabila"
    },
    {
      "id": "libra",
      "traditional": "Al-Mizan",
      "modern": "Libra",
      "malay": "Timbangan",
      "iau": "Lib",
      "starId": "star-zubeneschamali",
      "variants": "Mizan"
    },
    {
      "id": "scorpio",
      "traditional": "Al-\u2018Aqrab",
      "modern": "Scorpio",
      "malay": "Kalajengking",
      "iau": "Sco",
      "starId": "star-antares",
      "variants": "Aqrab/Akrab/Akrob"
    },
    {
      "id": "sagittarius",
      "traditional": "Al-Qaus",
      "modern": "Sagittarius",
      "malay": "Pemanah",
      "iau": "Sgr",
      "starId": "star-kaus-australis",
      "variants": "Qaus/Qaws/Kaus"
    },
    {
      "id": "capricorn",
      "traditional": "Al-Jadyu",
      "modern": "Capricorn",
      "malay": "Kambing Laut",
      "iau": "Cap",
      "starId": "star-deneb-algedi",
      "variants": "Jadyu/Jadi/Jadyi"
    },
    {
      "id": "aquarius",
      "traditional": "Al-Dalwu",
      "modern": "Aquarius",
      "malay": "Pembawa Air",
      "iau": "Aqr",
      "starId": "star-sadalsuud",
      "variants": "Dalwu/Dali/Dalw"
    },
    {
      "id": "pisces",
      "traditional": "Al-Hut",
      "modern": "Pisces",
      "malay": "Ikan",
      "iau": "Psc",
      "starId": "star-alpherg",
      "variants": "Hut"
    }
  ];
  var CLASSICAL_OBJECTS = [
    {
      "id": "body-sun",
      "kind": "body",
      "body": "Sun",
      "name": "Matahari",
      "traditional": "Syams",
      "group": "classical"
    },
    {
      "id": "body-moon",
      "kind": "body",
      "body": "Moon",
      "name": "Bulan",
      "traditional": "Qamar",
      "group": "classical"
    },
    {
      "id": "body-mercury",
      "kind": "body",
      "body": "Mercury",
      "name": "Utarid",
      "traditional": "\u2018Atharid",
      "group": "classical"
    },
    {
      "id": "body-venus",
      "kind": "body",
      "body": "Venus",
      "name": "Zuhrah",
      "traditional": "Zuhrah",
      "group": "classical"
    },
    {
      "id": "body-mars",
      "kind": "body",
      "body": "Mars",
      "name": "Marikh",
      "traditional": "Marikh",
      "group": "classical"
    },
    {
      "id": "body-jupiter",
      "kind": "body",
      "body": "Jupiter",
      "name": "Musytari",
      "traditional": "Musytari",
      "group": "classical"
    },
    {
      "id": "body-saturn",
      "kind": "body",
      "body": "Saturn",
      "name": "Zuhal",
      "traditional": "Zuhal",
      "group": "classical"
    },
    {
      "id": "body-uranus",
      "kind": "body",
      "body": "Uranus",
      "name": "Uranus",
      "traditional": "",
      "group": "modern-planets"
    },
    {
      "id": "body-neptune",
      "kind": "body",
      "body": "Neptune",
      "name": "Neptun",
      "traditional": "",
      "group": "modern-planets"
    }
  ];
  var STAR_CATALOG = [
    {
      "id": "star-hamal",
      "kind": "star",
      "name": "Hamal",
      "ra": 2.119555,
      "dec": 23.462423,
      "distanceLy": 65.811,
      "magnitude": 2.01,
      "hip": "9884",
      "constellation": "Ari",
      "constellationName": "Aries",
      "group": "zodiac",
      "burujId": "aries",
      "traditional": "",
      "context": "Wakil Al-Hamal (Aries)",
      "epoch": "J2000",
      "sourceId": "HYG 9861"
    },
    {
      "id": "star-aldebaran",
      "kind": "star",
      "name": "Aldebaran",
      "ra": 4.598677,
      "dec": 16.509301,
      "distanceLy": 66.644,
      "magnitude": 0.87,
      "hip": "21421",
      "constellation": "Tau",
      "constellationName": "Taurus",
      "group": "zodiac",
      "burujId": "taurus",
      "traditional": "",
      "context": "Wakil Al-Tsaur (Taurus)",
      "epoch": "J2000",
      "sourceId": "HYG 21368"
    },
    {
      "id": "star-pollux",
      "kind": "star",
      "name": "Pollux",
      "ra": 7.755277,
      "dec": 28.026199,
      "distanceLy": 33.785,
      "magnitude": 1.16,
      "hip": "37826",
      "constellation": "Gem",
      "constellationName": "Gemini",
      "group": "zodiac",
      "burujId": "gemini",
      "traditional": "",
      "context": "Wakil Al-Jauza\u2019 (Gemini)",
      "epoch": "J2000",
      "sourceId": "HYG 37718"
    },
    {
      "id": "star-tarf",
      "kind": "star",
      "name": "Tarf",
      "ra": 8.275256,
      "dec": 9.185545,
      "distanceLy": 303.401,
      "magnitude": 3.53,
      "hip": "40526",
      "constellation": "Cnc",
      "constellationName": "Cancer",
      "group": "zodiac",
      "burujId": "cancer",
      "traditional": "",
      "context": "Wakil Al-Sarathan (Cancer)",
      "epoch": "J2000",
      "sourceId": "HYG 40411"
    },
    {
      "id": "star-regulus",
      "kind": "star",
      "name": "Regulus",
      "ra": 10.139532,
      "dec": 11.967207,
      "distanceLy": 79.299,
      "magnitude": 1.36,
      "hip": "49669",
      "constellation": "Leo",
      "constellationName": "Leo",
      "group": "zodiac",
      "burujId": "leo",
      "traditional": "",
      "context": "Wakil Al-Asad (Leo)",
      "epoch": "J2000",
      "sourceId": "HYG 49528"
    },
    {
      "id": "star-spica",
      "kind": "star",
      "name": "Spica",
      "ra": 13.419883,
      "dec": -11.161322,
      "distanceLy": 249.737,
      "magnitude": 0.98,
      "hip": "65474",
      "constellation": "Vir",
      "constellationName": "Virgo",
      "group": "zodiac",
      "burujId": "virgo",
      "traditional": "",
      "context": "Wakil Al-Sunbulah (Virgo)",
      "epoch": "J2000",
      "sourceId": "HYG 65269"
    },
    {
      "id": "star-zubeneschamali",
      "kind": "star",
      "name": "Zubeneschamali",
      "ra": 15.283449,
      "dec": -9.382917,
      "distanceLy": 185.106,
      "magnitude": 2.61,
      "hip": "74785",
      "constellation": "Lib",
      "constellationName": "Libra",
      "group": "zodiac",
      "burujId": "libra",
      "traditional": "",
      "context": "Wakil Al-Mizan (Libra)",
      "epoch": "J2000",
      "sourceId": "HYG 74556"
    },
    {
      "id": "star-antares",
      "kind": "star",
      "name": "Antares",
      "ra": 16.490128,
      "dec": -26.432002,
      "distanceLy": 553.746,
      "magnitude": 1.06,
      "hip": "80763",
      "constellation": "Sco",
      "constellationName": "Scorpius",
      "group": "zodiac",
      "burujId": "scorpio",
      "traditional": "",
      "context": "Wakil Al-\u2018Aqrab (Scorpio)",
      "epoch": "J2000",
      "sourceId": "HYG 80519"
    },
    {
      "id": "star-kaus-australis",
      "kind": "star",
      "name": "Kaus Australis",
      "ra": 18.402868,
      "dec": -34.384616,
      "distanceLy": 143.302,
      "magnitude": 1.79,
      "hip": "90185",
      "constellation": "Sgr",
      "constellationName": "Sagittarius",
      "group": "zodiac",
      "burujId": "sagittarius",
      "traditional": "",
      "context": "Wakil Al-Qaus (Sagittarius)",
      "epoch": "J2000",
      "sourceId": "HYG 89906"
    },
    {
      "id": "star-deneb-algedi",
      "kind": "star",
      "name": "Deneb Algedi",
      "ra": 21.784011,
      "dec": -16.127286,
      "distanceLy": 38.704,
      "magnitude": 2.85,
      "hip": "107556",
      "constellation": "Cap",
      "constellationName": "Capricornus",
      "group": "zodiac",
      "burujId": "capricorn",
      "traditional": "",
      "context": "Wakil Al-Jadyu (Capricorn)",
      "epoch": "J2000",
      "sourceId": "HYG 107213"
    },
    {
      "id": "star-sadalsuud",
      "kind": "star",
      "name": "Sadalsuud",
      "ra": 21.525982,
      "dec": -5.571172,
      "distanceLy": 537.325,
      "magnitude": 2.9,
      "hip": "106278",
      "constellation": "Aqr",
      "constellationName": "Aquarius",
      "group": "zodiac",
      "burujId": "aquarius",
      "traditional": "",
      "context": "Wakil Al-Dalwu (Aquarius)",
      "epoch": "J2000",
      "sourceId": "HYG 105936"
    },
    {
      "id": "star-alpherg",
      "kind": "star",
      "name": "Alpherg",
      "ra": 1.524725,
      "dec": 15.345823,
      "distanceLy": 349.578,
      "magnitude": 3.62,
      "hip": "7097",
      "constellation": "Psc",
      "constellationName": "Pisces",
      "group": "zodiac",
      "burujId": "pisces",
      "traditional": "",
      "context": "Wakil Al-Hut (Pisces)",
      "epoch": "J2000",
      "sourceId": "HYG 7083"
    },
    {
      "id": "star-alnitak",
      "kind": "star",
      "name": "Alnitak",
      "ra": 5.679313,
      "dec": -1.942572,
      "distanceLy": 736.245,
      "magnitude": 1.74,
      "hip": "26727",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "Bintang Tiga Beradik",
      "context": "Bintang Tiga Beradik \u2014 \u03B6 Orionis",
      "epoch": "J2000",
      "sourceId": "HYG 26662"
    },
    {
      "id": "star-alnilam",
      "kind": "star",
      "name": "Alnilam",
      "ra": 5.603559,
      "dec": -1.20192,
      "distanceLy": 1976.705,
      "magnitude": 1.69,
      "hip": "26311",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "Bintang Tiga Beradik",
      "context": "Bintang Tiga Beradik \u2014 \u03B5 Orionis",
      "epoch": "J2000",
      "sourceId": "HYG 26246"
    },
    {
      "id": "star-mintaka",
      "kind": "star",
      "name": "Mintaka",
      "ra": 5.533445,
      "dec": -0.299092,
      "distanceLy": 692.476,
      "magnitude": 2.25,
      "hip": "25930",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "Bintang Tiga Beradik",
      "context": "Bintang Tiga Beradik \u2014 \u03B4 Orionis",
      "epoch": "J2000",
      "sourceId": "HYG 25865"
    },
    {
      "id": "star-rigel",
      "kind": "star",
      "name": "Rigel",
      "ra": 5.242298,
      "dec": -8.20164,
      "distanceLy": 862.848,
      "magnitude": 0.18,
      "hip": "24436",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Belantik (Orion)",
      "epoch": "J2000",
      "sourceId": "HYG 24378"
    },
    {
      "id": "star-betelgeuse",
      "kind": "star",
      "name": "Betelgeuse",
      "ra": 5.919529,
      "dec": 7.407063,
      "distanceLy": 497.949,
      "magnitude": 0.45,
      "hip": "27989",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Belantik (Orion)",
      "epoch": "J2000",
      "sourceId": "HYG 27919"
    },
    {
      "id": "star-bellatrix",
      "kind": "star",
      "name": "Bellatrix",
      "ra": 5.418851,
      "dec": 6.349702,
      "distanceLy": 252.443,
      "magnitude": 1.64,
      "hip": "25336",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Belantik (Orion)",
      "epoch": "J2000",
      "sourceId": "HYG 25273"
    },
    {
      "id": "star-saiph",
      "kind": "star",
      "name": "Saiph",
      "ra": 5.795941,
      "dec": -9.669605,
      "distanceLy": 647.136,
      "magnitude": 2.07,
      "hip": "27366",
      "constellation": "Ori",
      "constellationName": "Orion",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Belantik (Orion)",
      "epoch": "J2000",
      "sourceId": "HYG 27298"
    },
    {
      "id": "star-acrux",
      "kind": "star",
      "name": "Acrux",
      "ra": 12.443311,
      "dec": -63.099092,
      "distanceLy": 321.971,
      "magnitude": 0.77,
      "hip": "60718",
      "constellation": "Cru",
      "constellationName": "Crux",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Pari (Crux / Salib Selatan)",
      "epoch": "J2000",
      "sourceId": "HYG 60530"
    },
    {
      "id": "star-mimosa",
      "kind": "star",
      "name": "Mimosa",
      "ra": 12.795359,
      "dec": -59.688764,
      "distanceLy": 278.528,
      "magnitude": 1.25,
      "hip": "62434",
      "constellation": "Cru",
      "constellationName": "Crux",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Pari (Crux / Salib Selatan)",
      "epoch": "J2000",
      "sourceId": "HYG 62239"
    },
    {
      "id": "star-gacrux",
      "kind": "star",
      "name": "Gacrux",
      "ra": 12.519429,
      "dec": -57.113212,
      "distanceLy": 88.557,
      "magnitude": 1.59,
      "hip": "61084",
      "constellation": "Cru",
      "constellationName": "Crux",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Pari (Crux / Salib Selatan)",
      "epoch": "J2000",
      "sourceId": "HYG 60893"
    },
    {
      "id": "star-dubhe",
      "kind": "star",
      "name": "Dubhe",
      "ra": 11.062155,
      "dec": 61.751033,
      "distanceLy": 122.892,
      "magnitude": 1.81,
      "hip": "54061",
      "constellation": "UMa",
      "constellationName": "Ursa Major",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Biduk (bahagian Ursa Major)",
      "epoch": "J2000",
      "sourceId": "HYG 53905"
    },
    {
      "id": "star-merak",
      "kind": "star",
      "name": "Merak",
      "ra": 11.030677,
      "dec": 56.382427,
      "distanceLy": 79.745,
      "magnitude": 2.34,
      "hip": "53910",
      "constellation": "UMa",
      "constellationName": "Ursa Major",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Biduk (bahagian Ursa Major)",
      "epoch": "J2000",
      "sourceId": "HYG 53754"
    },
    {
      "id": "star-polaris",
      "kind": "star",
      "name": "Polaris",
      "ra": 2.52975,
      "dec": 89.264109,
      "distanceLy": 432.568,
      "magnitude": 1.97,
      "hip": "11767",
      "constellation": "UMi",
      "constellationName": "Ursa Minor",
      "group": "navigation",
      "burujId": "",
      "traditional": "",
      "context": "Ursa Minor",
      "epoch": "J2000",
      "sourceId": "HYG 11734"
    },
    {
      "id": "star-achernar",
      "kind": "star",
      "name": "Achernar",
      "ra": 1.628556,
      "dec": -57.236757,
      "distanceLy": 139.443,
      "magnitude": 0.45,
      "hip": "7588",
      "constellation": "Eri",
      "constellationName": "Eridanus",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 7574"
    },
    {
      "id": "star-altair",
      "kind": "star",
      "name": "Altair",
      "ra": 19.846388,
      "dec": 8.868322,
      "distanceLy": 16.73,
      "magnitude": 0.76,
      "hip": "97649",
      "constellation": "Aql",
      "constellationName": "Aquila",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 97338"
    },
    {
      "id": "star-arcturus",
      "kind": "star",
      "name": "Arcturus",
      "ra": 14.26103,
      "dec": 19.18241,
      "distanceLy": 36.717,
      "magnitude": -0.05,
      "hip": "69673",
      "constellation": "Boo",
      "constellationName": "Bo\xF6tes",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 69451"
    },
    {
      "id": "star-canopus",
      "kind": "star",
      "name": "Canopus",
      "ra": 6.399195,
      "dec": -52.69566,
      "distanceLy": 309.153,
      "magnitude": -0.62,
      "hip": "30438",
      "constellation": "Car",
      "constellationName": "Carina",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 30365"
    },
    {
      "id": "star-capella",
      "kind": "star",
      "name": "Capella",
      "ra": 5.27815,
      "dec": 45.997991,
      "distanceLy": 42.803,
      "magnitude": 0.08,
      "hip": "24608",
      "constellation": "Aur",
      "constellationName": "Auriga",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 24549"
    },
    {
      "id": "star-fomalhaut",
      "kind": "star",
      "name": "Fomalhaut",
      "ra": 22.960838,
      "dec": -29.622236,
      "distanceLy": 25.126,
      "magnitude": 1.17,
      "hip": "113368",
      "constellation": "PsA",
      "constellationName": "Piscis Austrinus",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 113008"
    },
    {
      "id": "star-procyon",
      "kind": "star",
      "name": "Procyon",
      "ra": 7.655033,
      "dec": 5.224993,
      "distanceLy": 11.462,
      "magnitude": 0.4,
      "hip": "37279",
      "constellation": "CMi",
      "constellationName": "Canis Minor",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 37173"
    },
    {
      "id": "star-sirius",
      "kind": "star",
      "name": "Sirius",
      "ra": 6.752481,
      "dec": -16.716116,
      "distanceLy": 8.601,
      "magnitude": -1.44,
      "hip": "32349",
      "constellation": "CMa",
      "constellationName": "Canis Major",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 32263"
    },
    {
      "id": "star-vega",
      "kind": "star",
      "name": "Vega",
      "ra": 18.61564,
      "dec": 38.783692,
      "distanceLy": 25.045,
      "magnitude": 0.03,
      "hip": "91262",
      "constellation": "Lyr",
      "constellationName": "Lyra",
      "group": "bright",
      "burujId": "",
      "traditional": "",
      "context": "",
      "epoch": "J2000",
      "sourceId": "HYG 90979"
    }
  ];
  var SKY_OBJECTS = [...CLASSICAL_OBJECTS, ...STAR_CATALOG];
  function skyObjectById(id) {
    return SKY_OBJECTS.find((object) => object.id === id) || null;
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/buruj-glyphs.js
  var BURUJ_GLYPHS = {
    aries: "M10 22 C4 26 4 38 14 38 C22 38 24 30 22 26 M38 22 C44 26 44 38 34 38 C26 38 24 30 26 26 M18 14 Q24 10 30 14",
    taurus: "M6 12 C12 22 18 26 24 26 C30 26 36 22 42 12 M16 34 C13 28 35 28 32 34 C35 40 13 40 16 34",
    gemini: "M14 8 C12 20 16 30 14 40 M34 8 C36 20 32 30 34 40 M10 8 C18 10 22 6 38 8 M10 40 C18 42 24 38 38 40 M24 8 V40",
    cancer: "M10 26 C6 18 14 12 18 18 M38 26 C42 18 34 12 30 18 M14 30 C20 34 28 34 34 30 M14 30 Q24 40 34 30 M24 24 V36 M16 36 L10 40 M32 36 L38 40",
    leo: "M24 16 C30 16 32 22 30 24 C28 28 20 28 18 24 C16 20 18 16 24 16 M32 22 C40 28 40 36 46 40 M36 36 C40 40 44 42 46 40",
    virgo: "M24 8 V42 M24 16 C18 16 14 12 14 8 C20 8 24 10 24 16 M24 16 C30 16 34 12 34 8 C28 8 24 10 24 16 M24 26 C18 26 14 22 14 18 C20 18 24 20 24 26 M24 26 C30 26 34 22 34 18 C28 18 24 20 24 26",
    libra: "M24 10 V40 M14 40 H34 M8 16 H40 M8 16 L4 28 Q10 32 16 28 L8 16 M40 16 L36 28 Q42 32 48 28 L40 16",
    scorpio: "M10 40 C10 30 24 34 24 26 C24 18 16 16 16 22 M24 26 C30 22 32 14 28 10 L30 6 L34 10 M28 10 L24 6",
    sagittarius: "M8 40 L40 8 M30 8 H40 V18 M14 34 L10 30 M18 30 L14 26 M24 24 L20 20 M12 38 L16 42",
    capricorn: "M6 16 C12 20 14 8 20 14 C26 20 26 30 34 30 C40 30 42 22 44 24 M34 30 C38 36 36 42 30 42 C26 42 24 38 26 36",
    aquarius: "M6 18 C10 14 14 22 18 18 S26 14 30 18 S38 22 42 18 M6 30 C10 26 14 34 18 30 S26 26 30 30 S38 34 42 30 M14 8 L20 10 L16 14 Z",
    pisces: "M6 16 C14 8 22 18 24 24 C22 30 14 40 6 32 M42 16 C34 8 26 18 24 24 C26 30 34 40 42 32 M24 24 H44"
  };

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/vendor/astronomy.esm.js
  var C_AUDAY = 173.1446326846693;
  var KM_PER_AU = 14959787069098932e-8;
  var AU_PER_LY = 63241.07708807546;
  var DEG2RAD = 0.017453292519943295;
  var HOUR2RAD = 0.26179938779914946;
  var RAD2DEG = 57.29577951308232;
  var RAD2HOUR = 3.819718634205488;
  var DAYS_PER_TROPICAL_YEAR = 365.24217;
  var J2000 = /* @__PURE__ */ new Date("2000-01-01T12:00:00Z");
  var PI2 = 2 * Math.PI;
  var ARC = 3600 * (180 / Math.PI);
  var ASEC2RAD = 484813681109536e-20;
  var ASEC180 = 180 * 60 * 60;
  var ASEC360 = 2 * ASEC180;
  var ANGVEL = 7292115e-11;
  var AU_PER_PARSEC = ASEC180 / Math.PI;
  var SUN_MAG_1AU = -0.17 - 5 * Math.log10(AU_PER_PARSEC);
  var SECONDS_PER_DAY = 24 * 3600;
  var MILLIS_PER_DAY = SECONDS_PER_DAY * 1e3;
  var SOLAR_DAYS_PER_SIDEREAL_DAY = 0.9972695717592592;
  var SUN_RADIUS_KM = 695700;
  var SUN_RADIUS_AU = SUN_RADIUS_KM / KM_PER_AU;
  var EARTH_FLATTENING = 0.996647180302104;
  var EARTH_FLATTENING_SQUARED = EARTH_FLATTENING * EARTH_FLATTENING;
  var EARTH_EQUATORIAL_RADIUS_KM = 6378.1366;
  var EARTH_EQUATORIAL_RADIUS_AU = EARTH_EQUATORIAL_RADIUS_KM / KM_PER_AU;
  var EARTH_POLAR_RADIUS_KM = EARTH_EQUATORIAL_RADIUS_KM * EARTH_FLATTENING;
  var EARTH_MEAN_RADIUS_KM = 6371;
  var EARTH_ATMOSPHERE_KM = 88;
  var EARTH_ECLIPSE_RADIUS_KM = EARTH_MEAN_RADIUS_KM + EARTH_ATMOSPHERE_KM;
  var MOON_EQUATORIAL_RADIUS_KM = 1738.1;
  var MOON_EQUATORIAL_RADIUS_AU = MOON_EQUATORIAL_RADIUS_KM / KM_PER_AU;
  var MOON_POLAR_RADIUS_KM = 1736;
  var MOON_POLAR_RADIUS_AU = MOON_POLAR_RADIUS_KM / KM_PER_AU;
  var REFRACTION_NEAR_HORIZON = 34 / 60;
  var EARTH_MOON_MASS_RATIO = 81.30056;
  var SUN_GM = 2959122082855911e-19;
  var EARTH_GM = 8887692390113509e-25;
  var JUPITER_GM = 2825345909524226e-22;
  var SATURN_GM = 8459715185680659e-23;
  var URANUS_GM = 1292024916781969e-23;
  var NEPTUNE_GM = 1524358900784276e-23;
  var MOON_GM = EARTH_GM / EARTH_MOON_MASS_RATIO;
  function VerifyBoolean(b2) {
    if (b2 !== true && b2 !== false) {
      console.trace();
      throw `Value is not boolean: ${b2}`;
    }
    return b2;
  }
  function VerifyNumber(x) {
    if (!Number.isFinite(x)) {
      console.trace();
      throw `Value is not a finite number: ${x}`;
    }
    return x;
  }
  function Frac(x) {
    return x - Math.floor(x);
  }
  var Body;
  (function(Body2) {
    Body2["Sun"] = "Sun";
    Body2["Moon"] = "Moon";
    Body2["Mercury"] = "Mercury";
    Body2["Venus"] = "Venus";
    Body2["Earth"] = "Earth";
    Body2["Mars"] = "Mars";
    Body2["Jupiter"] = "Jupiter";
    Body2["Saturn"] = "Saturn";
    Body2["Uranus"] = "Uranus";
    Body2["Neptune"] = "Neptune";
    Body2["Pluto"] = "Pluto";
    Body2["SSB"] = "SSB";
    Body2["EMB"] = "EMB";
    Body2["Star1"] = "Star1";
    Body2["Star2"] = "Star2";
    Body2["Star3"] = "Star3";
    Body2["Star4"] = "Star4";
    Body2["Star5"] = "Star5";
    Body2["Star6"] = "Star6";
    Body2["Star7"] = "Star7";
    Body2["Star8"] = "Star8";
  })(Body || (Body = {}));
  var StarList = [
    Body.Star1,
    Body.Star2,
    Body.Star3,
    Body.Star4,
    Body.Star5,
    Body.Star6,
    Body.Star7,
    Body.Star8
  ];
  var StarTable = [
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 },
    { ra: 0, dec: 0, dist: 0 }
  ];
  function GetStar(body) {
    const index = StarList.indexOf(body);
    return index >= 0 ? StarTable[index] : null;
  }
  function UserDefinedStar(body) {
    const star = GetStar(body);
    return star && star.dist > 0 ? star : null;
  }
  function DefineStar(body, ra, dec, distanceLightYears) {
    const star = GetStar(body);
    if (!star)
      throw `Invalid star body: ${body}`;
    VerifyNumber(ra);
    VerifyNumber(dec);
    VerifyNumber(distanceLightYears);
    if (ra < 0 || ra >= 24)
      throw `Invalid right ascension for star: ${ra}`;
    if (dec < -90 || dec > 90)
      throw `Invalid declination for star: ${dec}`;
    if (distanceLightYears < 1)
      throw `Invalid star distance: ${distanceLightYears}`;
    star.ra = ra;
    star.dec = dec;
    star.dist = distanceLightYears * AU_PER_LY;
  }
  var PrecessDirection;
  (function(PrecessDirection2) {
    PrecessDirection2[PrecessDirection2["From2000"] = 0] = "From2000";
    PrecessDirection2[PrecessDirection2["Into2000"] = 1] = "Into2000";
  })(PrecessDirection || (PrecessDirection = {}));
  var vsop = {
    Mercury: [
      [
        [
          [4.40250710144, 0, 0],
          [0.40989414977, 1.48302034195, 26087.9031415742],
          [0.050462942, 4.47785489551, 52175.8062831484],
          [0.00855346844, 1.16520322459, 78263.70942472259],
          [0.00165590362, 4.11969163423, 104351.61256629678],
          [34561897e-11, 0.77930768443, 130439.51570787099],
          [7583476e-11, 3.71348404924, 156527.41884944518]
        ],
        [
          [26087.90313685529, 0, 0],
          [0.01131199811, 6.21874197797, 26087.9031415742],
          [0.00292242298, 3.04449355541, 52175.8062831484],
          [75775081e-11, 6.08568821653, 78263.70942472259],
          [19676525e-11, 2.80965111777, 104351.61256629678]
        ]
      ],
      [
        [
          [0.11737528961, 1.98357498767, 26087.9031415742],
          [0.02388076996, 5.03738959686, 52175.8062831484],
          [0.01222839532, 3.14159265359, 0],
          [0.0054325181, 1.79644363964, 78263.70942472259],
          [0.0012977877, 4.83232503958, 104351.61256629678],
          [31866927e-11, 1.58088495658, 130439.51570787099],
          [7963301e-11, 4.60972126127, 156527.41884944518]
        ],
        [
          [0.00274646065, 3.95008450011, 26087.9031415742],
          [99737713e-11, 3.14159265359, 0]
        ]
      ],
      [
        [
          [0.39528271651, 0, 0],
          [0.07834131818, 6.19233722598, 26087.9031415742],
          [0.00795525558, 2.95989690104, 52175.8062831484],
          [0.00121281764, 6.01064153797, 78263.70942472259],
          [21921969e-11, 2.77820093972, 104351.61256629678],
          [4354065e-11, 5.82894543774, 130439.51570787099]
        ],
        [
          [0.0021734774, 4.65617158665, 26087.9031415742],
          [44141826e-11, 1.42385544001, 52175.8062831484]
        ]
      ]
    ],
    Venus: [
      [
        [
          [3.17614666774, 0, 0],
          [0.01353968419, 5.59313319619, 10213.285546211],
          [89891645e-11, 5.30650047764, 20426.571092422],
          [5477194e-11, 4.41630661466, 7860.4193924392],
          [3455741e-11, 2.6996444782, 11790.6290886588],
          [2372061e-11, 2.99377542079, 3930.2096962196],
          [1317168e-11, 5.18668228402, 26.2983197998],
          [1664146e-11, 4.25018630147, 1577.3435424478],
          [1438387e-11, 4.15745084182, 9683.5945811164],
          [1200521e-11, 6.15357116043, 30639.856638633]
        ],
        [
          [10213.28554621638, 0, 0],
          [95617813e-11, 2.4640651111, 10213.285546211],
          [7787201e-11, 0.6247848222, 20426.571092422]
        ]
      ],
      [
        [
          [0.05923638472, 0.26702775812, 10213.285546211],
          [40107978e-11, 1.14737178112, 20426.571092422],
          [32814918e-11, 3.14159265359, 0]
        ],
        [
          [0.00287821243, 1.88964962838, 10213.285546211]
        ]
      ],
      [
        [
          [0.72334820891, 0, 0],
          [0.00489824182, 4.02151831717, 10213.285546211],
          [1658058e-11, 4.90206728031, 20426.571092422],
          [1378043e-11, 1.12846591367, 11790.6290886588],
          [1632096e-11, 2.84548795207, 7860.4193924392],
          [498395e-11, 2.58682193892, 9683.5945811164],
          [221985e-11, 2.01346696541, 19367.1891622328],
          [237454e-11, 2.55136053886, 15720.8387848784]
        ],
        [
          [34551041e-11, 0.89198706276, 10213.285546211]
        ]
      ]
    ],
    Earth: [
      [
        [
          [1.75347045673, 0, 0],
          [0.03341656453, 4.66925680415, 6283.0758499914],
          [34894275e-11, 4.62610242189, 12566.1516999828],
          [3417572e-11, 2.82886579754, 3.523118349],
          [3497056e-11, 2.74411783405, 5753.3848848968],
          [3135899e-11, 3.62767041756, 77713.7714681205],
          [2676218e-11, 4.41808345438, 7860.4193924392],
          [2342691e-11, 6.13516214446, 3930.2096962196],
          [1273165e-11, 2.03709657878, 529.6909650946],
          [1324294e-11, 0.74246341673, 11506.7697697936],
          [901854e-11, 2.04505446477, 26.2983197998],
          [1199167e-11, 1.10962946234, 1577.3435424478],
          [857223e-11, 3.50849152283, 398.1490034082],
          [779786e-11, 1.17882681962, 5223.6939198022],
          [99025e-10, 5.23268072088, 5884.9268465832],
          [753141e-11, 2.53339052847, 5507.5532386674],
          [505267e-11, 4.58292599973, 18849.2275499742],
          [492392e-11, 4.20505711826, 775.522611324],
          [356672e-11, 2.91954114478, 0.0673103028],
          [284125e-11, 1.89869240932, 796.2980068164],
          [242879e-11, 0.34481445893, 5486.777843175],
          [317087e-11, 5.84901948512, 11790.6290886588],
          [271112e-11, 0.31486255375, 10977.078804699],
          [206217e-11, 4.80646631478, 2544.3144198834],
          [205478e-11, 1.86953770281, 5573.1428014331],
          [202318e-11, 2.45767790232, 6069.7767545534],
          [126225e-11, 1.08295459501, 20.7753954924],
          [155516e-11, 0.83306084617, 213.299095438]
        ],
        [
          [6283.0758499914, 0, 0],
          [0.00206058863, 2.67823455808, 6283.0758499914],
          [4303419e-11, 2.63512233481, 12566.1516999828]
        ],
        [
          [8721859e-11, 1.07253635559, 6283.0758499914]
        ]
      ],
      [
        [],
        [
          [0.00227777722, 3.4137662053, 6283.0758499914],
          [3805678e-11, 3.37063423795, 12566.1516999828]
        ]
      ],
      [
        [
          [1.00013988784, 0, 0],
          [0.01670699632, 3.09846350258, 6283.0758499914],
          [13956024e-11, 3.05524609456, 12566.1516999828],
          [308372e-10, 5.19846674381, 77713.7714681205],
          [1628463e-11, 1.17387558054, 5753.3848848968],
          [1575572e-11, 2.84685214877, 7860.4193924392],
          [924799e-11, 5.45292236722, 11506.7697697936],
          [542439e-11, 4.56409151453, 3930.2096962196],
          [47211e-10, 3.66100022149, 5884.9268465832],
          [85831e-11, 1.27079125277, 161000.6857376741],
          [57056e-11, 2.01374292245, 83996.84731811189],
          [55736e-11, 5.2415979917, 71430.69561812909],
          [174844e-11, 3.01193636733, 18849.2275499742],
          [243181e-11, 4.2734953079, 11790.6290886588]
        ],
        [
          [0.00103018607, 1.10748968172, 6283.0758499914],
          [1721238e-11, 1.06442300386, 12566.1516999828]
        ],
        [
          [4359385e-11, 5.78455133808, 6283.0758499914]
        ]
      ]
    ],
    Mars: [
      [
        [
          [6.20347711581, 0, 0],
          [0.18656368093, 5.0503710027, 3340.6124266998],
          [0.01108216816, 5.40099836344, 6681.2248533996],
          [91798406e-11, 5.75478744667, 10021.8372800994],
          [27744987e-11, 5.97049513147, 3.523118349],
          [10610235e-11, 2.93958560338, 2281.2304965106],
          [12315897e-11, 0.84956094002, 2810.9214616052],
          [8926784e-11, 4.15697846427, 0.0172536522],
          [8715691e-11, 6.11005153139, 13362.4497067992],
          [6797556e-11, 0.36462229657, 398.1490034082],
          [7774872e-11, 3.33968761376, 5621.8429232104],
          [3575078e-11, 1.6618650571, 2544.3144198834],
          [4161108e-11, 0.22814971327, 2942.4634232916],
          [3075252e-11, 0.85696614132, 191.4482661116],
          [2628117e-11, 0.64806124465, 3337.0893083508],
          [2937546e-11, 6.07893711402, 0.0673103028],
          [2389414e-11, 5.03896442664, 796.2980068164],
          [2579844e-11, 0.02996736156, 3344.1355450488],
          [1528141e-11, 1.14979301996, 6151.533888305],
          [1798806e-11, 0.65634057445, 529.6909650946],
          [1264357e-11, 3.62275122593, 5092.1519581158],
          [1286228e-11, 3.06796065034, 2146.1654164752],
          [1546404e-11, 2.91579701718, 1751.539531416],
          [1024902e-11, 3.69334099279, 8962.4553499102],
          [891566e-11, 0.18293837498, 16703.062133499],
          [858759e-11, 2.4009381194, 2914.0142358238],
          [832715e-11, 2.46418619474, 3340.5951730476],
          [83272e-10, 4.49495782139, 3340.629680352],
          [712902e-11, 3.66335473479, 1059.3819301892],
          [748723e-11, 3.82248614017, 155.4203994342],
          [723861e-11, 0.67497311481, 3738.761430108],
          [635548e-11, 2.92182225127, 8432.7643848156],
          [655162e-11, 0.48864064125, 3127.3133312618],
          [550474e-11, 3.81001042328, 0.9803210682],
          [55275e-10, 4.47479317037, 1748.016413067],
          [425966e-11, 0.55364317304, 6283.0758499914],
          [415131e-11, 0.49662285038, 213.299095438],
          [472167e-11, 3.62547124025, 1194.4470102246],
          [306551e-11, 0.38052848348, 6684.7479717486],
          [312141e-11, 0.99853944405, 6677.7017350506],
          [293198e-11, 4.22131299634, 20.7753954924],
          [302375e-11, 4.48618007156, 3532.0606928114],
          [274027e-11, 0.54222167059, 3340.545116397],
          [281079e-11, 5.88163521788, 1349.8674096588],
          [231183e-11, 1.28242156993, 3870.3033917944],
          [283602e-11, 5.7688543494, 3149.1641605882],
          [236117e-11, 5.75503217933, 3333.498879699],
          [274033e-11, 0.13372524985, 3340.6797370026],
          [299395e-11, 2.78323740866, 6254.6266625236]
        ],
        [
          [3340.61242700512, 0, 0],
          [0.01457554523, 3.60433733236, 3340.6124266998],
          [0.00168414711, 3.92318567804, 6681.2248533996],
          [20622975e-11, 4.26108844583, 10021.8372800994],
          [3452392e-11, 4.7321039319, 3.523118349],
          [2586332e-11, 4.60670058555, 13362.4497067992],
          [841535e-11, 4.45864030426, 2281.2304965106]
        ],
        [
          [58152577e-11, 2.04961712429, 3340.6124266998],
          [13459579e-11, 2.45738706163, 6681.2248533996]
        ]
      ],
      [
        [
          [0.03197134986, 3.76832042431, 3340.6124266998],
          [0.00298033234, 4.10616996305, 6681.2248533996],
          [0.00289104742, 0, 0],
          [31365539e-11, 4.4465105309, 10021.8372800994],
          [34841e-9, 4.7881254926, 13362.4497067992]
        ],
        [
          [0.00217310991, 6.04472194776, 3340.6124266998],
          [20976948e-11, 3.14159265359, 0],
          [12834709e-11, 1.60810667915, 6681.2248533996]
        ]
      ],
      [
        [
          [1.53033488271, 0, 0],
          [0.1418495316, 3.47971283528, 3340.6124266998],
          [0.00660776362, 3.81783443019, 6681.2248533996],
          [46179117e-11, 4.15595316782, 10021.8372800994],
          [8109733e-11, 5.55958416318, 2810.9214616052],
          [7485318e-11, 1.77239078402, 5621.8429232104],
          [5523191e-11, 1.3643630377, 2281.2304965106],
          [382516e-10, 4.49407183687, 13362.4497067992],
          [2306537e-11, 0.09081579001, 2544.3144198834],
          [1999396e-11, 5.36059617709, 3337.0893083508],
          [2484394e-11, 4.9254563992, 2942.4634232916],
          [1960195e-11, 4.74249437639, 3344.1355450488],
          [1167119e-11, 2.11260868341, 5092.1519581158],
          [1102816e-11, 5.00908403998, 398.1490034082],
          [899066e-11, 4.40791133207, 529.6909650946],
          [992252e-11, 5.83861961952, 6151.533888305],
          [807354e-11, 2.10217065501, 1059.3819301892],
          [797915e-11, 3.44839203899, 796.2980068164],
          [740975e-11, 1.49906336885, 2146.1654164752]
        ],
        [
          [0.01107433345, 2.03250524857, 3340.6124266998],
          [0.00103175887, 2.37071847807, 6681.2248533996],
          [128772e-9, 0, 0],
          [1081588e-10, 2.70888095665, 10021.8372800994]
        ],
        [
          [44242249e-11, 0.47930604954, 3340.6124266998],
          [8138042e-11, 0.86998389204, 6681.2248533996]
        ]
      ]
    ],
    Jupiter: [
      [
        [
          [0.59954691494, 0, 0],
          [0.09695898719, 5.06191793158, 529.6909650946],
          [0.00573610142, 1.44406205629, 7.1135470008],
          [0.00306389205, 5.41734730184, 1059.3819301892],
          [97178296e-11, 4.14264726552, 632.7837393132],
          [72903078e-11, 3.64042916389, 522.5774180938],
          [64263975e-11, 3.41145165351, 103.0927742186],
          [39806064e-11, 2.29376740788, 419.4846438752],
          [38857767e-11, 1.27231755835, 316.3918696566],
          [27964629e-11, 1.7845459182, 536.8045120954],
          [1358973e-10, 5.7748104079, 1589.0728952838],
          [8246349e-11, 3.5822792584, 206.1855484372],
          [8768704e-11, 3.63000308199, 949.1756089698],
          [7368042e-11, 5.0810119427, 735.8765135318],
          [626315e-10, 0.02497628807, 213.299095438],
          [6114062e-11, 4.51319998626, 1162.4747044078],
          [4905396e-11, 1.32084470588, 110.2063212194],
          [5305285e-11, 1.30671216791, 14.2270940016],
          [5305441e-11, 4.18625634012, 1052.2683831884],
          [4647248e-11, 4.69958103684, 3.9321532631],
          [3045023e-11, 4.31676431084, 426.598190876],
          [2609999e-11, 1.56667394063, 846.0828347512],
          [2028191e-11, 1.06376530715, 3.1813937377],
          [1764763e-11, 2.14148655117, 1066.49547719],
          [1722972e-11, 3.88036268267, 1265.5674786264],
          [1920945e-11, 0.97168196472, 639.897286314],
          [1633223e-11, 3.58201833555, 515.463871093],
          [1431999e-11, 4.29685556046, 625.6701923124],
          [973272e-11, 4.09764549134, 95.9792272178]
        ],
        [
          [529.69096508814, 0, 0],
          [0.00489503243, 4.2208293947, 529.6909650946],
          [0.00228917222, 6.02646855621, 7.1135470008],
          [30099479e-11, 4.54540782858, 1059.3819301892],
          [2072092e-10, 5.45943156902, 522.5774180938],
          [12103653e-11, 0.16994816098, 536.8045120954],
          [6067987e-11, 4.42422292017, 103.0927742186],
          [5433968e-11, 3.98480737746, 419.4846438752],
          [4237744e-11, 5.89008707199, 14.2270940016]
        ],
        [
          [47233601e-11, 4.32148536482, 7.1135470008],
          [30649436e-11, 2.929777887, 529.6909650946],
          [14837605e-11, 3.14159265359, 0]
        ]
      ],
      [
        [
          [0.02268615702, 3.55852606721, 529.6909650946],
          [0.00109971634, 3.90809347197, 1059.3819301892],
          [0.00110090358, 0, 0],
          [8101428e-11, 3.60509572885, 522.5774180938],
          [6043996e-11, 4.25883108339, 1589.0728952838],
          [6437782e-11, 0.30627119215, 536.8045120954]
        ],
        [
          [78203446e-11, 1.52377859742, 529.6909650946]
        ]
      ],
      [
        [
          [5.20887429326, 0, 0],
          [0.25209327119, 3.49108639871, 529.6909650946],
          [0.00610599976, 3.84115365948, 1059.3819301892],
          [0.00282029458, 2.57419881293, 632.7837393132],
          [0.00187647346, 2.07590383214, 522.5774180938],
          [86792905e-11, 0.71001145545, 419.4846438752],
          [72062974e-11, 0.21465724607, 536.8045120954],
          [65517248e-11, 5.9799588479, 316.3918696566],
          [29134542e-11, 1.67759379655, 103.0927742186],
          [30135335e-11, 2.16132003734, 949.1756089698],
          [23453271e-11, 3.54023522184, 735.8765135318],
          [22283743e-11, 4.19362594399, 1589.0728952838],
          [23947298e-11, 0.2745803748, 7.1135470008],
          [13032614e-11, 2.96042965363, 1162.4747044078],
          [970336e-10, 1.90669633585, 206.1855484372],
          [12749023e-11, 2.71550286592, 1052.2683831884],
          [7057931e-11, 2.18184839926, 1265.5674786264],
          [6137703e-11, 6.26418240033, 846.0828347512],
          [2616976e-11, 2.00994012876, 1581.959348283]
        ],
        [
          [0.0127180152, 2.64937512894, 529.6909650946],
          [61661816e-11, 3.00076460387, 1059.3819301892],
          [53443713e-11, 3.89717383175, 522.5774180938],
          [31185171e-11, 4.88276958012, 536.8045120954],
          [41390269e-11, 0, 0]
        ]
      ]
    ],
    Saturn: [
      [
        [
          [0.87401354025, 0, 0],
          [0.11107659762, 3.96205090159, 213.299095438],
          [0.01414150957, 4.58581516874, 7.1135470008],
          [0.00398379389, 0.52112032699, 206.1855484372],
          [0.00350769243, 3.30329907896, 426.598190876],
          [0.00206816305, 0.24658372002, 103.0927742186],
          [792713e-9, 3.84007056878, 220.4126424388],
          [23990355e-11, 4.66976924553, 110.2063212194],
          [16573588e-11, 0.43719228296, 419.4846438752],
          [14906995e-11, 5.76903183869, 316.3918696566],
          [1582029e-10, 0.93809155235, 632.7837393132],
          [14609559e-11, 1.56518472, 3.9321532631],
          [13160301e-11, 4.44891291899, 14.2270940016],
          [15053543e-11, 2.71669915667, 639.897286314],
          [13005299e-11, 5.98119023644, 11.0457002639],
          [10725067e-11, 3.12939523827, 202.2533951741],
          [5863206e-11, 0.23656938524, 529.6909650946],
          [5227757e-11, 4.20783365759, 3.1813937377],
          [6126317e-11, 1.76328667907, 277.0349937414],
          [5019687e-11, 3.17787728405, 433.7117378768],
          [459255e-10, 0.61977744975, 199.0720014364],
          [4005867e-11, 2.24479718502, 63.7358983034],
          [2953796e-11, 0.98280366998, 95.9792272178],
          [387367e-10, 3.22283226966, 138.5174968707],
          [2461186e-11, 2.03163875071, 735.8765135318],
          [3269484e-11, 0.77492638211, 949.1756089698],
          [1758145e-11, 3.2658010994, 522.5774180938],
          [1640172e-11, 5.5050445305, 846.0828347512],
          [1391327e-11, 4.02333150505, 323.5054166574],
          [1580648e-11, 4.37265307169, 309.2783226558],
          [1123498e-11, 2.83726798446, 415.5524906121],
          [1017275e-11, 3.71700135395, 227.5261894396],
          [848642e-11, 3.1915017083, 209.3669421749]
        ],
        [
          [213.2990952169, 0, 0],
          [0.01297370862, 1.82834923978, 213.299095438],
          [0.00564345393, 2.88499717272, 7.1135470008],
          [93734369e-11, 1.06311793502, 426.598190876],
          [0.00107674962, 2.27769131009, 206.1855484372],
          [40244455e-11, 2.04108104671, 220.4126424388],
          [19941774e-11, 1.2795439047, 103.0927742186],
          [10511678e-11, 2.7488034213, 14.2270940016],
          [6416106e-11, 0.38238295041, 639.897286314],
          [4848994e-11, 2.43037610229, 419.4846438752],
          [4056892e-11, 2.92133209468, 110.2063212194],
          [3768635e-11, 3.6496533078, 3.9321532631]
        ],
        [
          [0.0011644133, 1.17988132879, 7.1135470008],
          [91841837e-11, 0.0732519584, 213.299095438],
          [36661728e-11, 0, 0],
          [15274496e-11, 4.06493179167, 206.1855484372]
        ]
      ],
      [
        [
          [0.04330678039, 3.60284428399, 213.299095438],
          [0.00240348302, 2.85238489373, 426.598190876],
          [84745939e-11, 0, 0],
          [30863357e-11, 3.48441504555, 220.4126424388],
          [34116062e-11, 0.57297307557, 206.1855484372],
          [1473407e-10, 2.11846596715, 639.897286314],
          [9916667e-11, 5.79003188904, 419.4846438752],
          [6993564e-11, 4.7360468972, 7.1135470008],
          [4807588e-11, 5.43305312061, 316.3918696566]
        ],
        [
          [0.00198927992, 4.93901017903, 213.299095438],
          [36947916e-11, 3.14159265359, 0],
          [17966989e-11, 0.5197943111, 426.598190876]
        ]
      ],
      [
        [
          [9.55758135486, 0, 0],
          [0.52921382865, 2.39226219573, 213.299095438],
          [0.01873679867, 5.2354960466, 206.1855484372],
          [0.01464663929, 1.64763042902, 426.598190876],
          [0.00821891141, 5.93520042303, 316.3918696566],
          [0.00547506923, 5.0153261898, 103.0927742186],
          [0.0037168465, 2.27114821115, 220.4126424388],
          [0.00361778765, 3.13904301847, 7.1135470008],
          [0.00140617506, 5.70406606781, 632.7837393132],
          [0.00108974848, 3.29313390175, 110.2063212194],
          [69006962e-11, 5.94099540992, 419.4846438752],
          [61053367e-11, 0.94037691801, 639.897286314],
          [48913294e-11, 1.55733638681, 202.2533951741],
          [34143772e-11, 0.19519102597, 277.0349937414],
          [32401773e-11, 5.47084567016, 949.1756089698],
          [20936596e-11, 0.46349251129, 735.8765135318],
          [9796004e-11, 5.20477537945, 1265.5674786264],
          [11993338e-11, 5.98050967385, 846.0828347512],
          [208393e-9, 1.52102476129, 433.7117378768],
          [15298404e-11, 3.0594381494, 529.6909650946],
          [6465823e-11, 0.17732249942, 1052.2683831884],
          [11380257e-11, 1.7310542704, 522.5774180938],
          [3419618e-11, 4.94550542171, 1581.959348283]
        ],
        [
          [0.0618298134, 0.2584351148, 213.299095438],
          [0.00506577242, 0.71114625261, 206.1855484372],
          [0.00341394029, 5.79635741658, 426.598190876],
          [0.00188491195, 0.47215589652, 220.4126424388],
          [0.00186261486, 3.14159265359, 0],
          [0.00143891146, 1.40744822888, 7.1135470008]
        ],
        [
          [0.00436902572, 4.78671677509, 213.299095438]
        ]
      ]
    ],
    Uranus: [
      [
        [
          [5.48129294297, 0, 0],
          [0.09260408234, 0.89106421507, 74.7815985673],
          [0.01504247898, 3.6271926092, 1.4844727083],
          [0.00365981674, 1.89962179044, 73.297125859],
          [0.00272328168, 3.35823706307, 149.5631971346],
          [70328461e-11, 5.39254450063, 63.7358983034],
          [68892678e-11, 6.09292483287, 76.2660712756],
          [61998615e-11, 2.26952066061, 2.9689454166],
          [61950719e-11, 2.85098872691, 11.0457002639],
          [2646877e-10, 3.14152083966, 71.8126531507],
          [25710476e-11, 6.11379840493, 454.9093665273],
          [2107885e-10, 4.36059339067, 148.0787244263],
          [17818647e-11, 1.74436930289, 36.6485629295],
          [14613507e-11, 4.73732166022, 3.9321532631],
          [11162509e-11, 5.8268179635, 224.3447957019],
          [1099791e-10, 0.48865004018, 138.5174968707],
          [9527478e-11, 2.95516862826, 35.1640902212],
          [7545601e-11, 5.236265824, 109.9456887885],
          [4220241e-11, 3.23328220918, 70.8494453042],
          [40519e-9, 2.277550173, 151.0476698429],
          [3354596e-11, 1.0654900738, 4.4534181249],
          [2926718e-11, 4.62903718891, 9.5612275556],
          [349034e-10, 5.48306144511, 146.594251718],
          [3144069e-11, 4.75199570434, 77.7505439839],
          [2922333e-11, 5.35235361027, 85.8272988312],
          [2272788e-11, 4.36600400036, 70.3281804424],
          [2051219e-11, 1.51773566586, 0.1118745846],
          [2148602e-11, 0.60745949945, 38.1330356378],
          [1991643e-11, 4.92437588682, 277.0349937414],
          [1376226e-11, 2.04283539351, 65.2203710117],
          [1666902e-11, 3.62744066769, 380.12776796],
          [1284107e-11, 3.11347961505, 202.2533951741],
          [1150429e-11, 0.93343589092, 3.1813937377],
          [1533221e-11, 2.58594681212, 52.6901980395],
          [1281604e-11, 0.54271272721, 222.8603229936],
          [1372139e-11, 4.19641530878, 111.4301614968],
          [1221029e-11, 0.1990065003, 108.4612160802],
          [946181e-11, 1.19253165736, 127.4717966068],
          [1150989e-11, 4.17898916639, 33.6796175129]
        ],
        [
          [74.7815986091, 0, 0],
          [0.00154332863, 5.24158770553, 74.7815985673],
          [24456474e-11, 1.71260334156, 1.4844727083],
          [9258442e-11, 0.4282973235, 11.0457002639],
          [8265977e-11, 1.50218091379, 63.7358983034],
          [915016e-10, 1.41213765216, 149.5631971346]
        ]
      ],
      [
        [
          [0.01346277648, 2.61877810547, 74.7815985673],
          [623414e-9, 5.08111189648, 149.5631971346],
          [61601196e-11, 3.14159265359, 0],
          [9963722e-11, 1.61603805646, 76.2660712756],
          [992616e-10, 0.57630380333, 73.297125859]
        ],
        [
          [34101978e-11, 0.01321929936, 74.7815985673]
        ]
      ],
      [
        [
          [19.21264847206, 0, 0],
          [0.88784984413, 5.60377527014, 74.7815985673],
          [0.03440836062, 0.32836099706, 73.297125859],
          [0.0205565386, 1.7829515933, 149.5631971346],
          [0.0064932241, 4.52247285911, 76.2660712756],
          [0.00602247865, 3.86003823674, 63.7358983034],
          [0.00496404167, 1.40139935333, 454.9093665273],
          [0.00338525369, 1.58002770318, 138.5174968707],
          [0.00243509114, 1.57086606044, 71.8126531507],
          [0.00190522303, 1.99809394714, 1.4844727083],
          [0.00161858838, 2.79137786799, 148.0787244263],
          [0.00143706183, 1.38368544947, 11.0457002639],
          [93192405e-11, 0.17437220467, 36.6485629295],
          [71424548e-11, 4.24509236074, 224.3447957019],
          [89806014e-11, 3.66105364565, 109.9456887885],
          [39009723e-11, 1.66971401684, 70.8494453042],
          [46677296e-11, 1.39976401694, 35.1640902212],
          [39025624e-11, 3.36234773834, 277.0349937414],
          [36755274e-11, 3.88649278513, 146.594251718],
          [30348723e-11, 0.70100838798, 151.0476698429],
          [29156413e-11, 3.180563367, 77.7505439839],
          [22637073e-11, 0.72518687029, 529.6909650946],
          [11959076e-11, 1.7504339214, 984.6003316219],
          [25620756e-11, 5.25656086672, 380.12776796]
        ],
        [
          [0.01479896629, 3.67205697578, 74.7815985673]
        ]
      ]
    ],
    Neptune: [
      [
        [
          [5.31188633046, 0, 0],
          [0.0179847553, 2.9010127389, 38.1330356378],
          [0.01019727652, 0.48580922867, 1.4844727083],
          [0.00124531845, 4.83008090676, 36.6485629295],
          [42064466e-11, 5.41054993053, 2.9689454166],
          [37714584e-11, 6.09221808686, 35.1640902212],
          [33784738e-11, 1.24488874087, 76.2660712756],
          [16482741e-11, 7727998e-11, 491.5579294568],
          [9198584e-11, 4.93747051954, 39.6175083461],
          [899425e-10, 0.27462171806, 175.1660598002]
        ],
        [
          [38.13303563957, 0, 0],
          [16604172e-11, 4.86323329249, 1.4844727083],
          [15744045e-11, 2.27887427527, 38.1330356378]
        ]
      ],
      [
        [
          [0.03088622933, 1.44104372644, 38.1330356378],
          [27780087e-11, 5.91271884599, 76.2660712756],
          [27623609e-11, 0, 0],
          [15355489e-11, 2.52123799551, 36.6485629295],
          [15448133e-11, 3.50877079215, 39.6175083461]
        ]
      ],
      [
        [
          [30.07013205828, 0, 0],
          [0.27062259632, 1.32999459377, 38.1330356378],
          [0.01691764014, 3.25186135653, 36.6485629295],
          [0.00807830553, 5.18592878704, 1.4844727083],
          [0.0053776051, 4.52113935896, 35.1640902212],
          [0.00495725141, 1.5710564165, 491.5579294568],
          [0.00274571975, 1.84552258866, 175.1660598002],
          [1201232e-10, 1.92059384991, 1021.2488945514],
          [0.00121801746, 5.79754470298, 76.2660712756],
          [0.00100896068, 0.3770272493, 73.297125859],
          [0.00135134092, 3.37220609835, 39.6175083461],
          [7571796e-11, 1.07149207335, 388.4651552382]
        ]
      ]
    ]
  };
  function DeltaT_EspenakMeeus(ut) {
    var u2, u22, u3, u4, u5, u6, u7;
    const y2 = 2e3 + (ut - 14) / DAYS_PER_TROPICAL_YEAR;
    if (y2 < -500) {
      u2 = (y2 - 1820) / 100;
      return -20 + 32 * u2 * u2;
    }
    if (y2 < 500) {
      u2 = y2 / 100;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      u5 = u22 * u3;
      u6 = u3 * u3;
      return 10583.6 - 1014.41 * u2 + 33.78311 * u22 - 5.952053 * u3 - 0.1798452 * u4 + 0.022174192 * u5 + 0.0090316521 * u6;
    }
    if (y2 < 1600) {
      u2 = (y2 - 1e3) / 100;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      u5 = u22 * u3;
      u6 = u3 * u3;
      return 1574.2 - 556.01 * u2 + 71.23472 * u22 + 0.319781 * u3 - 0.8503463 * u4 - 5050998e-9 * u5 + 0.0083572073 * u6;
    }
    if (y2 < 1700) {
      u2 = y2 - 1600;
      u22 = u2 * u2;
      u3 = u2 * u22;
      return 120 - 0.9808 * u2 - 0.01532 * u22 + u3 / 7129;
    }
    if (y2 < 1800) {
      u2 = y2 - 1700;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      return 8.83 + 0.1603 * u2 - 59285e-7 * u22 + 13336e-8 * u3 - u4 / 1174e3;
    }
    if (y2 < 1860) {
      u2 = y2 - 1800;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      u5 = u22 * u3;
      u6 = u3 * u3;
      u7 = u3 * u4;
      return 13.72 - 0.332447 * u2 + 68612e-7 * u22 + 41116e-7 * u3 - 37436e-8 * u4 + 121272e-10 * u5 - 1699e-10 * u6 + 875e-12 * u7;
    }
    if (y2 < 1900) {
      u2 = y2 - 1860;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      u5 = u22 * u3;
      return 7.62 + 0.5737 * u2 - 0.251754 * u22 + 0.01680668 * u3 - 4473624e-10 * u4 + u5 / 233174;
    }
    if (y2 < 1920) {
      u2 = y2 - 1900;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      return -2.79 + 1.494119 * u2 - 0.0598939 * u22 + 61966e-7 * u3 - 197e-6 * u4;
    }
    if (y2 < 1941) {
      u2 = y2 - 1920;
      u22 = u2 * u2;
      u3 = u2 * u22;
      return 21.2 + 0.84493 * u2 - 0.0761 * u22 + 20936e-7 * u3;
    }
    if (y2 < 1961) {
      u2 = y2 - 1950;
      u22 = u2 * u2;
      u3 = u2 * u22;
      return 29.07 + 0.407 * u2 - u22 / 233 + u3 / 2547;
    }
    if (y2 < 1986) {
      u2 = y2 - 1975;
      u22 = u2 * u2;
      u3 = u2 * u22;
      return 45.45 + 1.067 * u2 - u22 / 260 - u3 / 718;
    }
    if (y2 < 2005) {
      u2 = y2 - 2e3;
      u22 = u2 * u2;
      u3 = u2 * u22;
      u4 = u22 * u22;
      u5 = u22 * u3;
      return 63.86 + 0.3345 * u2 - 0.060374 * u22 + 17275e-7 * u3 + 651814e-9 * u4 + 2373599e-11 * u5;
    }
    if (y2 < 2050) {
      u2 = y2 - 2e3;
      return 62.92 + 0.32217 * u2 + 5589e-6 * u2 * u2;
    }
    if (y2 < 2150) {
      u2 = (y2 - 1820) / 100;
      return -20 + 32 * u2 * u2 - 0.5628 * (2150 - y2);
    }
    u2 = (y2 - 1820) / 100;
    return -20 + 32 * u2 * u2;
  }
  var DeltaT = DeltaT_EspenakMeeus;
  function TerrestrialTime(ut) {
    return ut + DeltaT(ut) / 86400;
  }
  var AstroTime = class _AstroTime {
    /**
     * @param {FlexibleDateTime} date
     *      A JavaScript Date object, a numeric UTC value expressed in J2000 days, or another AstroTime object.
     */
    constructor(date) {
      if (date instanceof _AstroTime) {
        this.date = date.date;
        this.ut = date.ut;
        this.tt = date.tt;
        return;
      }
      const MillisPerDay = 1e3 * 3600 * 24;
      if (date instanceof Date && Number.isFinite(date.getTime())) {
        this.date = date;
        this.ut = (date.getTime() - J2000.getTime()) / MillisPerDay;
        this.tt = TerrestrialTime(this.ut);
        return;
      }
      if (Number.isFinite(date)) {
        this.date = new Date(J2000.getTime() + date * MillisPerDay);
        this.ut = date;
        this.tt = TerrestrialTime(this.ut);
        return;
      }
      throw "Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date.";
    }
    /**
     * @brief Creates an `AstroTime` value from a Terrestrial Time (TT) day value.
     *
     * This function can be used in rare cases where a time must be based
     * on Terrestrial Time (TT) rather than Universal Time (UT).
     * Most developers will want to invoke `new AstroTime(ut)` with a universal time
     * instead of this function, because usually time is based on civil time adjusted
     * by leap seconds to match the Earth's rotation, rather than the uniformly
     * flowing TT used to calculate solar system dynamics. In rare cases
     * where the caller already knows TT, this function is provided to create
     * an `AstroTime` value that can be passed to Astronomy Engine functions.
     *
     * @param {number} tt
     *      The number of days since the J2000 epoch as expressed in Terrestrial Time.
     *
     * @returns {AstroTime}
     *      An `AstroTime` object for the specified terrestrial time.
     */
    static FromTerrestrialTime(tt) {
      let time = new _AstroTime(tt);
      for (; ; ) {
        const err = tt - time.tt;
        if (Math.abs(err) < 1e-12)
          return time;
        time = time.AddDays(err);
      }
    }
    /**
     * Formats an `AstroTime` object as an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)
     * date/time string in UTC, to millisecond resolution.
     * Example: `2018-08-17T17:22:04.050Z`
     * @returns {string}
     */
    toString() {
      return this.date.toISOString();
    }
    /**
     * Returns a new `AstroTime` object adjusted by the floating point number of days.
     * Does NOT modify the original `AstroTime` object.
     *
     * @param {number} days
     *      The floating point number of days by which to adjust the given date and time.
     *      Positive values adjust the date toward the future, and
     *      negative values adjust the date toward the past.
     *
     * @returns {AstroTime}
     */
    AddDays(days) {
      return new _AstroTime(this.ut + days);
    }
  };
  function InterpolateTime(time1, time2, fraction) {
    return new AstroTime(time1.ut + fraction * (time2.ut - time1.ut));
  }
  function MakeTime(date) {
    if (date instanceof AstroTime) {
      return date;
    }
    return new AstroTime(date);
  }
  function iau2000b(time) {
    function mod(x) {
      return x % ASEC360 * ASEC2RAD;
    }
    const t2 = time.tt / 36525;
    const elp = mod(128710479305e-5 + t2 * 1295965810481e-4);
    const f2 = mod(335779.526232 + t2 * 17395272628478e-4);
    const d2 = mod(107226070369e-5 + t2 * 1602961601209e-3);
    const om = mod(450160.398036 - t2 * 69628905431e-4);
    let sarg = Math.sin(om);
    let carg = Math.cos(om);
    let dp = (-172064161 - 174666 * t2) * sarg + 33386 * carg;
    let de = (92052331 + 9086 * t2) * carg + 15377 * sarg;
    let arg = 2 * (f2 - d2 + om);
    sarg = Math.sin(arg);
    carg = Math.cos(arg);
    dp += (-13170906 - 1675 * t2) * sarg - 13696 * carg;
    de += (5730336 - 3015 * t2) * carg - 4587 * sarg;
    arg = 2 * (f2 + om);
    sarg = Math.sin(arg);
    carg = Math.cos(arg);
    dp += (-2276413 - 234 * t2) * sarg + 2796 * carg;
    de += (978459 - 485 * t2) * carg + 1374 * sarg;
    arg = 2 * om;
    sarg = Math.sin(arg);
    carg = Math.cos(arg);
    dp += (2074554 + 207 * t2) * sarg - 698 * carg;
    de += (-897492 + 470 * t2) * carg - 291 * sarg;
    sarg = Math.sin(elp);
    carg = Math.cos(elp);
    dp += (1475877 - 3633 * t2) * sarg + 11817 * carg;
    de += (73871 - 184 * t2) * carg - 1924 * sarg;
    return {
      dpsi: -135e-6 + dp * 1e-7,
      deps: 388e-6 + de * 1e-7
    };
  }
  function mean_obliq(time) {
    var t2 = time.tt / 36525;
    var asec = ((((-434e-10 * t2 - 576e-9) * t2 + 20034e-7) * t2 - 1831e-7) * t2 - 46.836769) * t2 + 84381.406;
    return asec / 3600;
  }
  var cache_e_tilt;
  function e_tilt(time) {
    if (!cache_e_tilt || Math.abs(cache_e_tilt.tt - time.tt) > 1e-6) {
      const nut = iau2000b(time);
      const mean_ob = mean_obliq(time);
      const true_ob = mean_ob + nut.deps / 3600;
      cache_e_tilt = {
        tt: time.tt,
        dpsi: nut.dpsi,
        deps: nut.deps,
        ee: nut.dpsi * Math.cos(mean_ob * DEG2RAD) / 15,
        mobl: mean_ob,
        tobl: true_ob
      };
    }
    return cache_e_tilt;
  }
  function obl_ecl2equ_vec(oblDegrees, pos) {
    const obl = oblDegrees * DEG2RAD;
    const cos_obl = Math.cos(obl);
    const sin_obl = Math.sin(obl);
    return [
      pos[0],
      pos[1] * cos_obl - pos[2] * sin_obl,
      pos[1] * sin_obl + pos[2] * cos_obl
    ];
  }
  function ecl2equ_vec(time, pos) {
    return obl_ecl2equ_vec(mean_obliq(time), pos);
  }
  var CalcMoonCount = 0;
  function CalcMoon(time) {
    ++CalcMoonCount;
    const T2 = time.tt / 36525;
    function DeclareArray1(xmin, xmax) {
      const array = [];
      let i2;
      for (i2 = 0; i2 <= xmax - xmin; ++i2) {
        array.push(0);
      }
      return { min: xmin, array };
    }
    function DeclareArray2(xmin, xmax, ymin, ymax) {
      const array = [];
      for (let i2 = 0; i2 <= xmax - xmin; ++i2) {
        array.push(DeclareArray1(ymin, ymax));
      }
      return { min: xmin, array };
    }
    function ArrayGet2(a2, x, y2) {
      const m2 = a2.array[x - a2.min];
      return m2.array[y2 - m2.min];
    }
    function ArraySet2(a2, x, y2, v2) {
      const m2 = a2.array[x - a2.min];
      m2.array[y2 - m2.min] = v2;
    }
    let S2, MAX, ARG, FAC, I, J, T22, DGAM, DLAM, N2, GAM1C, SINPI, L0, L2, LS, F2, D2, DL0, DL, DLS, DF, DD, DS;
    let coArray = DeclareArray2(-6, 6, 1, 4);
    let siArray = DeclareArray2(-6, 6, 1, 4);
    function CO(x, y2) {
      return ArrayGet2(coArray, x, y2);
    }
    function SI(x, y2) {
      return ArrayGet2(siArray, x, y2);
    }
    function SetCO(x, y2, v2) {
      return ArraySet2(coArray, x, y2, v2);
    }
    function SetSI(x, y2, v2) {
      return ArraySet2(siArray, x, y2, v2);
    }
    function AddThe(c1, s1, c2, s2, func) {
      func(c1 * c2 - s1 * s2, s1 * c2 + c1 * s2);
    }
    function Sine(phi) {
      return Math.sin(PI2 * phi);
    }
    T22 = T2 * T2;
    DLAM = 0;
    DS = 0;
    GAM1C = 0;
    SINPI = 3422.7;
    var S1 = Sine(0.19833 + 0.05611 * T2);
    var S22 = Sine(0.27869 + 0.04508 * T2);
    var S3 = Sine(0.16827 - 0.36903 * T2);
    var S4 = Sine(0.34734 - 5.37261 * T2);
    var S5 = Sine(0.10498 - 5.37899 * T2);
    var S6 = Sine(0.42681 - 0.41855 * T2);
    var S7 = Sine(0.14943 - 5.37511 * T2);
    DL0 = 0.84 * S1 + 0.31 * S22 + 14.27 * S3 + 7.26 * S4 + 0.28 * S5 + 0.24 * S6;
    DL = 2.94 * S1 + 0.31 * S22 + 14.27 * S3 + 9.34 * S4 + 1.12 * S5 + 0.83 * S6;
    DLS = -6.4 * S1 - 1.89 * S6;
    DF = 0.21 * S1 + 0.31 * S22 + 14.27 * S3 - 88.7 * S4 - 15.3 * S5 + 0.24 * S6 - 1.86 * S7;
    DD = DL0 - DLS;
    DGAM = -3332e-9 * Sine(0.59734 - 5.37261 * T2) - 539e-9 * Sine(0.35498 - 5.37899 * T2) - 64e-9 * Sine(0.39943 - 5.37511 * T2);
    L0 = PI2 * Frac(0.60643382 + 1336.85522467 * T2 - 313e-8 * T22) + DL0 / ARC;
    L2 = PI2 * Frac(0.37489701 + 1325.55240982 * T2 + 2565e-8 * T22) + DL / ARC;
    LS = PI2 * Frac(0.99312619 + 99.99735956 * T2 - 44e-8 * T22) + DLS / ARC;
    F2 = PI2 * Frac(0.25909118 + 1342.2278298 * T2 - 892e-8 * T22) + DF / ARC;
    D2 = PI2 * Frac(0.82736186 + 1236.85308708 * T2 - 397e-8 * T22) + DD / ARC;
    for (I = 1; I <= 4; ++I) {
      switch (I) {
        case 1:
          ARG = L2;
          MAX = 4;
          FAC = 1.000002208;
          break;
        case 2:
          ARG = LS;
          MAX = 3;
          FAC = 0.997504612 - 2495388e-9 * T2;
          break;
        case 3:
          ARG = F2;
          MAX = 4;
          FAC = 1.000002708 + 139.978 * DGAM;
          break;
        case 4:
          ARG = D2;
          MAX = 6;
          FAC = 1;
          break;
        default:
          throw `Internal error: I = ${I}`;
      }
      SetCO(0, I, 1);
      SetCO(1, I, Math.cos(ARG) * FAC);
      SetSI(0, I, 0);
      SetSI(1, I, Math.sin(ARG) * FAC);
      for (J = 2; J <= MAX; ++J) {
        AddThe(CO(J - 1, I), SI(J - 1, I), CO(1, I), SI(1, I), (c2, s2) => (SetCO(J, I, c2), SetSI(J, I, s2)));
      }
      for (J = 1; J <= MAX; ++J) {
        SetCO(-J, I, CO(J, I));
        SetSI(-J, I, -SI(J, I));
      }
    }
    function Term(p2, q, r2, s2) {
      var result = { x: 1, y: 0 };
      var I2 = [0, p2, q, r2, s2];
      for (var k = 1; k <= 4; ++k)
        if (I2[k] !== 0)
          AddThe(result.x, result.y, CO(I2[k], k), SI(I2[k], k), (c2, s3) => (result.x = c2, result.y = s3));
      return result;
    }
    function AddSol(coeffl, coeffs, coeffg, coeffp, p2, q, r2, s2) {
      var result = Term(p2, q, r2, s2);
      DLAM += coeffl * result.y;
      DS += coeffs * result.y;
      GAM1C += coeffg * result.x;
      SINPI += coeffp * result.x;
    }
    AddSol(13.902, 14.06, -1e-3, 0.2607, 0, 0, 0, 4);
    AddSol(0.403, -4.01, 0.394, 23e-4, 0, 0, 0, 3);
    AddSol(2369.912, 2373.36, 0.601, 28.2333, 0, 0, 0, 2);
    AddSol(-125.154, -112.79, -0.725, -0.9781, 0, 0, 0, 1);
    AddSol(1.979, 6.98, -0.445, 0.0433, 1, 0, 0, 4);
    AddSol(191.953, 192.72, 0.029, 3.0861, 1, 0, 0, 2);
    AddSol(-8.466, -13.51, 0.455, -0.1093, 1, 0, 0, 1);
    AddSol(22639.5, 22609.07, 0.079, 186.5398, 1, 0, 0, 0);
    AddSol(18.609, 3.59, -0.094, 0.0118, 1, 0, 0, -1);
    AddSol(-4586.465, -4578.13, -0.077, 34.3117, 1, 0, 0, -2);
    AddSol(3.215, 5.44, 0.192, -0.0386, 1, 0, 0, -3);
    AddSol(-38.428, -38.64, 1e-3, 0.6008, 1, 0, 0, -4);
    AddSol(-0.393, -1.43, -0.092, 86e-4, 1, 0, 0, -6);
    AddSol(-0.289, -1.59, 0.123, -53e-4, 0, 1, 0, 4);
    AddSol(-24.42, -25.1, 0.04, -0.3, 0, 1, 0, 2);
    AddSol(18.023, 17.93, 7e-3, 0.1494, 0, 1, 0, 1);
    AddSol(-668.146, -126.98, -1.302, -0.3997, 0, 1, 0, 0);
    AddSol(0.56, 0.32, -1e-3, -37e-4, 0, 1, 0, -1);
    AddSol(-165.145, -165.06, 0.054, 1.9178, 0, 1, 0, -2);
    AddSol(-1.877, -6.46, -0.416, 0.0339, 0, 1, 0, -4);
    AddSol(0.213, 1.02, -0.074, 54e-4, 2, 0, 0, 4);
    AddSol(14.387, 14.78, -0.017, 0.2833, 2, 0, 0, 2);
    AddSol(-0.586, -1.2, 0.054, -0.01, 2, 0, 0, 1);
    AddSol(769.016, 767.96, 0.107, 10.1657, 2, 0, 0, 0);
    AddSol(1.75, 2.01, -0.018, 0.0155, 2, 0, 0, -1);
    AddSol(-211.656, -152.53, 5.679, -0.3039, 2, 0, 0, -2);
    AddSol(1.225, 0.91, -0.03, -88e-4, 2, 0, 0, -3);
    AddSol(-30.773, -34.07, -0.308, 0.3722, 2, 0, 0, -4);
    AddSol(-0.57, -1.4, -0.074, 0.0109, 2, 0, 0, -6);
    AddSol(-2.921, -11.75, 0.787, -0.0484, 1, 1, 0, 2);
    AddSol(1.267, 1.52, -0.022, 0.0164, 1, 1, 0, 1);
    AddSol(-109.673, -115.18, 0.461, -0.949, 1, 1, 0, 0);
    AddSol(-205.962, -182.36, 2.056, 1.4437, 1, 1, 0, -2);
    AddSol(0.233, 0.36, 0.012, -25e-4, 1, 1, 0, -3);
    AddSol(-4.391, -9.66, -0.471, 0.0673, 1, 1, 0, -4);
    AddSol(0.283, 1.53, -0.111, 6e-3, 1, -1, 0, 4);
    AddSol(14.577, 31.7, -1.54, 0.2302, 1, -1, 0, 2);
    AddSol(147.687, 138.76, 0.679, 1.1528, 1, -1, 0, 0);
    AddSol(-1.089, 0.55, 0.021, 0, 1, -1, 0, -1);
    AddSol(28.475, 23.59, -0.443, -0.2257, 1, -1, 0, -2);
    AddSol(-0.276, -0.38, -6e-3, -36e-4, 1, -1, 0, -3);
    AddSol(0.636, 2.27, 0.146, -0.0102, 1, -1, 0, -4);
    AddSol(-0.189, -1.68, 0.131, -28e-4, 0, 2, 0, 2);
    AddSol(-7.486, -0.66, -0.037, -86e-4, 0, 2, 0, 0);
    AddSol(-8.096, -16.35, -0.74, 0.0918, 0, 2, 0, -2);
    AddSol(-5.741, -0.04, 0, -9e-4, 0, 0, 2, 2);
    AddSol(0.255, 0, 0, 0, 0, 0, 2, 1);
    AddSol(-411.608, -0.2, 0, -0.0124, 0, 0, 2, 0);
    AddSol(0.584, 0.84, 0, 71e-4, 0, 0, 2, -1);
    AddSol(-55.173, -52.14, 0, -0.1052, 0, 0, 2, -2);
    AddSol(0.254, 0.25, 0, -17e-4, 0, 0, 2, -3);
    AddSol(0.025, -1.67, 0, 31e-4, 0, 0, 2, -4);
    AddSol(1.06, 2.96, -0.166, 0.0243, 3, 0, 0, 2);
    AddSol(36.124, 50.64, -1.3, 0.6215, 3, 0, 0, 0);
    AddSol(-13.193, -16.4, 0.258, -0.1187, 3, 0, 0, -2);
    AddSol(-1.187, -0.74, 0.042, 74e-4, 3, 0, 0, -4);
    AddSol(-0.293, -0.31, -2e-3, 46e-4, 3, 0, 0, -6);
    AddSol(-0.29, -1.45, 0.116, -51e-4, 2, 1, 0, 2);
    AddSol(-7.649, -10.56, 0.259, -0.1038, 2, 1, 0, 0);
    AddSol(-8.627, -7.59, 0.078, -0.0192, 2, 1, 0, -2);
    AddSol(-2.74, -2.54, 0.022, 0.0324, 2, 1, 0, -4);
    AddSol(1.181, 3.32, -0.212, 0.0213, 2, -1, 0, 2);
    AddSol(9.703, 11.67, -0.151, 0.1268, 2, -1, 0, 0);
    AddSol(-0.352, -0.37, 1e-3, -28e-4, 2, -1, 0, -1);
    AddSol(-2.494, -1.17, -3e-3, -17e-4, 2, -1, 0, -2);
    AddSol(0.36, 0.2, -0.012, -43e-4, 2, -1, 0, -4);
    AddSol(-1.167, -1.25, 8e-3, -0.0106, 1, 2, 0, 0);
    AddSol(-7.412, -6.12, 0.117, 0.0484, 1, 2, 0, -2);
    AddSol(-0.311, -0.65, -0.032, 44e-4, 1, 2, 0, -4);
    AddSol(0.757, 1.82, -0.105, 0.0112, 1, -2, 0, 2);
    AddSol(2.58, 2.32, 0.027, 0.0196, 1, -2, 0, 0);
    AddSol(2.533, 2.4, -0.014, -0.0212, 1, -2, 0, -2);
    AddSol(-0.344, -0.57, -0.025, 36e-4, 0, 3, 0, -2);
    AddSol(-0.992, -0.02, 0, 0, 1, 0, 2, 2);
    AddSol(-45.099, -0.02, 0, -1e-3, 1, 0, 2, 0);
    AddSol(-0.179, -9.52, 0, -0.0833, 1, 0, 2, -2);
    AddSol(-0.301, -0.33, 0, 14e-4, 1, 0, 2, -4);
    AddSol(-6.382, -3.37, 0, -0.0481, 1, 0, -2, 2);
    AddSol(39.528, 85.13, 0, -0.7136, 1, 0, -2, 0);
    AddSol(9.366, 0.71, 0, -0.0112, 1, 0, -2, -2);
    AddSol(0.202, 0.02, 0, 0, 1, 0, -2, -4);
    AddSol(0.415, 0.1, 0, 13e-4, 0, 1, 2, 0);
    AddSol(-2.152, -2.26, 0, -66e-4, 0, 1, 2, -2);
    AddSol(-1.44, -1.3, 0, 14e-4, 0, 1, -2, 2);
    AddSol(0.384, -0.04, 0, 0, 0, 1, -2, -2);
    AddSol(1.938, 3.6, -0.145, 0.0401, 4, 0, 0, 0);
    AddSol(-0.952, -1.58, 0.052, -0.013, 4, 0, 0, -2);
    AddSol(-0.551, -0.94, 0.032, -97e-4, 3, 1, 0, 0);
    AddSol(-0.482, -0.57, 5e-3, -45e-4, 3, 1, 0, -2);
    AddSol(0.681, 0.96, -0.026, 0.0115, 3, -1, 0, 0);
    AddSol(-0.297, -0.27, 2e-3, -9e-4, 2, 2, 0, -2);
    AddSol(0.254, 0.21, -3e-3, 0, 2, -2, 0, -2);
    AddSol(-0.25, -0.22, 4e-3, 14e-4, 1, 3, 0, -2);
    AddSol(-3.996, 0, 0, 4e-4, 2, 0, 2, 0);
    AddSol(0.557, -0.75, 0, -9e-3, 2, 0, 2, -2);
    AddSol(-0.459, -0.38, 0, -53e-4, 2, 0, -2, 2);
    AddSol(-1.298, 0.74, 0, 4e-4, 2, 0, -2, 0);
    AddSol(0.538, 1.14, 0, -0.0141, 2, 0, -2, -2);
    AddSol(0.263, 0.02, 0, 0, 1, 1, 2, 0);
    AddSol(0.426, 0.07, 0, -6e-4, 1, 1, -2, -2);
    AddSol(-0.304, 0.03, 0, 3e-4, 1, -1, 2, 0);
    AddSol(-0.372, -0.19, 0, -27e-4, 1, -1, -2, 2);
    AddSol(0.418, 0, 0, 0, 0, 0, 4, 0);
    AddSol(-0.33, -0.04, 0, 0, 3, 0, 2, 0);
    function ADDN(coeffn, p2, q, r2, s2) {
      return coeffn * Term(p2, q, r2, s2).y;
    }
    N2 = 0;
    N2 += ADDN(-526.069, 0, 0, 1, -2);
    N2 += ADDN(-3.352, 0, 0, 1, -4);
    N2 += ADDN(44.297, 1, 0, 1, -2);
    N2 += ADDN(-6, 1, 0, 1, -4);
    N2 += ADDN(20.599, -1, 0, 1, 0);
    N2 += ADDN(-30.598, -1, 0, 1, -2);
    N2 += ADDN(-24.649, -2, 0, 1, 0);
    N2 += ADDN(-2, -2, 0, 1, -2);
    N2 += ADDN(-22.571, 0, 1, 1, -2);
    N2 += ADDN(10.985, 0, -1, 1, -2);
    DLAM += 0.82 * Sine(0.7736 - 62.5512 * T2) + 0.31 * Sine(0.0466 - 125.1025 * T2) + 0.35 * Sine(0.5785 - 25.1042 * T2) + 0.66 * Sine(0.4591 + 1335.8075 * T2) + 0.64 * Sine(0.313 - 91.568 * T2) + 1.14 * Sine(0.148 + 1331.2898 * T2) + 0.21 * Sine(0.5918 + 1056.5859 * T2) + 0.44 * Sine(0.5784 + 1322.8595 * T2) + 0.24 * Sine(0.2275 - 5.7374 * T2) + 0.28 * Sine(0.2965 + 2.6929 * T2) + 0.33 * Sine(0.3132 + 6.3368 * T2);
    S2 = F2 + DS / ARC;
    let lat_seconds = (1.000002708 + 139.978 * DGAM) * (18518.511 + 1.189 + GAM1C) * Math.sin(S2) - 6.24 * Math.sin(3 * S2) + N2;
    return {
      geo_eclip_lon: PI2 * Frac((L0 + DLAM / ARC) / PI2),
      geo_eclip_lat: Math.PI / (180 * 3600) * lat_seconds,
      distance_au: ARC * EARTH_EQUATORIAL_RADIUS_AU / (0.999953253 * SINPI)
    };
  }
  function rotate(rot, vec) {
    return [
      rot.rot[0][0] * vec[0] + rot.rot[1][0] * vec[1] + rot.rot[2][0] * vec[2],
      rot.rot[0][1] * vec[0] + rot.rot[1][1] * vec[1] + rot.rot[2][1] * vec[2],
      rot.rot[0][2] * vec[0] + rot.rot[1][2] * vec[1] + rot.rot[2][2] * vec[2]
    ];
  }
  function precession(pos, time, dir) {
    const r2 = precession_rot(time, dir);
    return rotate(r2, pos);
  }
  function precession_rot(time, dir) {
    const t2 = time.tt / 36525;
    let eps0 = 84381.406;
    let psia = ((((-951e-10 * t2 + 132851e-9) * t2 - 114045e-8) * t2 - 1.0790069) * t2 + 5038.481507) * t2;
    let omegaa = ((((3337e-10 * t2 - 467e-9) * t2 - 772503e-8) * t2 + 0.0512623) * t2 - 0.025754) * t2 + eps0;
    let chia = ((((-56e-9 * t2 + 170663e-9) * t2 - 121197e-8) * t2 - 2.3814292) * t2 + 10.556403) * t2;
    eps0 *= ASEC2RAD;
    psia *= ASEC2RAD;
    omegaa *= ASEC2RAD;
    chia *= ASEC2RAD;
    const sa = Math.sin(eps0);
    const ca = Math.cos(eps0);
    const sb = Math.sin(-psia);
    const cb = Math.cos(-psia);
    const sc = Math.sin(-omegaa);
    const cc = Math.cos(-omegaa);
    const sd = Math.sin(chia);
    const cd = Math.cos(chia);
    const xx = cd * cb - sb * sd * cc;
    const yx = cd * sb * ca + sd * cc * cb * ca - sa * sd * sc;
    const zx = cd * sb * sa + sd * cc * cb * sa + ca * sd * sc;
    const xy = -sd * cb - sb * cd * cc;
    const yy = -sd * sb * ca + cd * cc * cb * ca - sa * cd * sc;
    const zy = -sd * sb * sa + cd * cc * cb * sa + ca * cd * sc;
    const xz = sb * sc;
    const yz = -sc * cb * ca - sa * cc;
    const zz = -sc * cb * sa + cc * ca;
    if (dir === PrecessDirection.Into2000) {
      return new RotationMatrix([
        [xx, yx, zx],
        [xy, yy, zy],
        [xz, yz, zz]
      ]);
    }
    if (dir === PrecessDirection.From2000) {
      return new RotationMatrix([
        [xx, xy, xz],
        [yx, yy, yz],
        [zx, zy, zz]
      ]);
    }
    throw "Invalid precess direction";
  }
  function era(time) {
    const thet1 = 0.779057273264 + 0.00273781191135448 * time.ut;
    const thet3 = time.ut % 1;
    let theta = 360 * ((thet1 + thet3) % 1);
    if (theta < 0) {
      theta += 360;
    }
    return theta;
  }
  var sidereal_time_cache;
  function sidereal_time(time) {
    if (!sidereal_time_cache || sidereal_time_cache.tt !== time.tt) {
      const t2 = time.tt / 36525;
      let eqeq = 15 * e_tilt(time).ee;
      const theta = era(time);
      const st = eqeq + 0.014506 + ((((-368e-10 * t2 - 29956e-9) * t2 - 44e-8) * t2 + 1.3915817) * t2 + 4612.156534) * t2;
      let gst = (st / 3600 + theta) % 360 / 15;
      if (gst < 0) {
        gst += 24;
      }
      sidereal_time_cache = {
        tt: time.tt,
        st: gst
      };
    }
    return sidereal_time_cache.st;
  }
  function terra(observer, st) {
    const phi = observer.latitude * DEG2RAD;
    const sinphi = Math.sin(phi);
    const cosphi = Math.cos(phi);
    const c2 = 1 / Math.hypot(cosphi, EARTH_FLATTENING * sinphi);
    const s2 = EARTH_FLATTENING_SQUARED * c2;
    const ht_km = observer.height / 1e3;
    const ach = EARTH_EQUATORIAL_RADIUS_KM * c2 + ht_km;
    const ash = EARTH_EQUATORIAL_RADIUS_KM * s2 + ht_km;
    const stlocl = (15 * st + observer.longitude) * DEG2RAD;
    const sinst = Math.sin(stlocl);
    const cosst = Math.cos(stlocl);
    return {
      pos: [ach * cosphi * cosst / KM_PER_AU, ach * cosphi * sinst / KM_PER_AU, ash * sinphi / KM_PER_AU],
      vel: [-ANGVEL * ach * cosphi * sinst * 86400 / KM_PER_AU, ANGVEL * ach * cosphi * cosst * 86400 / KM_PER_AU, 0]
    };
  }
  function nutation(pos, time, dir) {
    const r2 = nutation_rot(time, dir);
    return rotate(r2, pos);
  }
  function nutation_rot(time, dir) {
    const tilt = e_tilt(time);
    const oblm = tilt.mobl * DEG2RAD;
    const oblt = tilt.tobl * DEG2RAD;
    const psi = tilt.dpsi * ASEC2RAD;
    const cobm = Math.cos(oblm);
    const sobm = Math.sin(oblm);
    const cobt = Math.cos(oblt);
    const sobt = Math.sin(oblt);
    const cpsi = Math.cos(psi);
    const spsi = Math.sin(psi);
    const xx = cpsi;
    const yx = -spsi * cobm;
    const zx = -spsi * sobm;
    const xy = spsi * cobt;
    const yy = cpsi * cobm * cobt + sobm * sobt;
    const zy = cpsi * sobm * cobt - cobm * sobt;
    const xz = spsi * sobt;
    const yz = cpsi * cobm * sobt - sobm * cobt;
    const zz = cpsi * sobm * sobt + cobm * cobt;
    if (dir === PrecessDirection.From2000) {
      return new RotationMatrix([
        [xx, xy, xz],
        [yx, yy, yz],
        [zx, zy, zz]
      ]);
    }
    if (dir === PrecessDirection.Into2000) {
      return new RotationMatrix([
        [xx, yx, zx],
        [xy, yy, zy],
        [xz, yz, zz]
      ]);
    }
    throw "Invalid precess direction";
  }
  function gyration(pos, time, dir) {
    return dir === PrecessDirection.Into2000 ? precession(nutation(pos, time, dir), time, dir) : nutation(precession(pos, time, dir), time, dir);
  }
  function geo_pos(time, observer) {
    const gast = sidereal_time(time);
    const pos = terra(observer, gast).pos;
    return gyration(pos, time, PrecessDirection.Into2000);
  }
  var Vector = class {
    constructor(x, y2, z, t2) {
      this.x = x;
      this.y = y2;
      this.z = z;
      this.t = t2;
    }
    /**
     * Returns the length of the vector in astronomical units (AU).
     * @returns {number}
     */
    Length() {
      return Math.hypot(this.x, this.y, this.z);
    }
  };
  var StateVector = class {
    constructor(x, y2, z, vx, vy, vz, t2) {
      this.x = x;
      this.y = y2;
      this.z = z;
      this.vx = vx;
      this.vy = vy;
      this.vz = vz;
      this.t = t2;
    }
  };
  var Spherical = class {
    constructor(lat, lon, dist) {
      this.lat = VerifyNumber(lat);
      this.lon = VerifyNumber(lon);
      this.dist = VerifyNumber(dist);
    }
  };
  var EquatorialCoordinates = class {
    constructor(ra, dec, dist, vec) {
      this.ra = VerifyNumber(ra);
      this.dec = VerifyNumber(dec);
      this.dist = VerifyNumber(dist);
      this.vec = vec;
    }
  };
  var RotationMatrix = class {
    constructor(rot) {
      this.rot = rot;
    }
  };
  var HorizontalCoordinates = class {
    constructor(azimuth, altitude, ra, dec) {
      this.azimuth = VerifyNumber(azimuth);
      this.altitude = VerifyNumber(altitude);
      this.ra = VerifyNumber(ra);
      this.dec = VerifyNumber(dec);
    }
  };
  function VectorFromArray(av, time) {
    return new Vector(av[0], av[1], av[2], time);
  }
  function vector2radec(pos, time) {
    const vec = VectorFromArray(pos, time);
    const xyproj = vec.x * vec.x + vec.y * vec.y;
    const dist = Math.sqrt(xyproj + vec.z * vec.z);
    if (xyproj === 0) {
      if (vec.z === 0)
        throw "Indeterminate sky coordinates";
      return new EquatorialCoordinates(0, vec.z < 0 ? -90 : 90, dist, vec);
    }
    let ra = RAD2HOUR * Math.atan2(vec.y, vec.x);
    if (ra < 0)
      ra += 24;
    const dec = RAD2DEG * Math.atan2(pos[2], Math.sqrt(xyproj));
    return new EquatorialCoordinates(ra, dec, dist, vec);
  }
  function spin(angle, pos) {
    const angr = angle * DEG2RAD;
    const c2 = Math.cos(angr);
    const s2 = Math.sin(angr);
    return [c2 * pos[0] + s2 * pos[1], c2 * pos[1] - s2 * pos[0], pos[2]];
  }
  function Horizon(date, observer, ra, dec, refraction) {
    let time = MakeTime(date);
    VerifyObserver(observer);
    VerifyNumber(ra);
    VerifyNumber(dec);
    const sinlat = Math.sin(observer.latitude * DEG2RAD);
    const coslat = Math.cos(observer.latitude * DEG2RAD);
    const sinlon = Math.sin(observer.longitude * DEG2RAD);
    const coslon = Math.cos(observer.longitude * DEG2RAD);
    const sindc = Math.sin(dec * DEG2RAD);
    const cosdc = Math.cos(dec * DEG2RAD);
    const sinra = Math.sin(ra * HOUR2RAD);
    const cosra = Math.cos(ra * HOUR2RAD);
    let uze = [coslat * coslon, coslat * sinlon, sinlat];
    let une = [-sinlat * coslon, -sinlat * sinlon, coslat];
    let uwe = [sinlon, -coslon, 0];
    const spin_angle = -15 * sidereal_time(time);
    let uz = spin(spin_angle, uze);
    let un = spin(spin_angle, une);
    let uw = spin(spin_angle, uwe);
    let p2 = [cosdc * cosra, cosdc * sinra, sindc];
    const pz = p2[0] * uz[0] + p2[1] * uz[1] + p2[2] * uz[2];
    const pn = p2[0] * un[0] + p2[1] * un[1] + p2[2] * un[2];
    const pw = p2[0] * uw[0] + p2[1] * uw[1] + p2[2] * uw[2];
    let proj = Math.hypot(pn, pw);
    let az;
    if (proj > 0) {
      az = -RAD2DEG * Math.atan2(pw, pn);
      if (az < 0)
        az += 360;
    } else {
      az = 0;
    }
    let zd = RAD2DEG * Math.atan2(proj, pz);
    let out_ra = ra;
    let out_dec = dec;
    if (refraction) {
      let zd0 = zd;
      let refr = Refraction(refraction, 90 - zd);
      zd -= refr;
      if (refr > 0 && zd > 3e-4) {
        const sinzd = Math.sin(zd * DEG2RAD);
        const coszd = Math.cos(zd * DEG2RAD);
        const sinzd0 = Math.sin(zd0 * DEG2RAD);
        const coszd0 = Math.cos(zd0 * DEG2RAD);
        const pr = [];
        for (let j2 = 0; j2 < 3; ++j2) {
          pr.push((p2[j2] - coszd0 * uz[j2]) / sinzd0 * sinzd + uz[j2] * coszd);
        }
        proj = Math.hypot(pr[0], pr[1]);
        if (proj > 0) {
          out_ra = RAD2HOUR * Math.atan2(pr[1], pr[0]);
          if (out_ra < 0) {
            out_ra += 24;
          }
        } else {
          out_ra = 0;
        }
        out_dec = RAD2DEG * Math.atan2(pr[2], proj);
      }
    }
    return new HorizontalCoordinates(az, 90 - zd, out_ra, out_dec);
  }
  function VerifyObserver(observer) {
    if (!(observer instanceof Observer)) {
      throw `Not an instance of the Observer class: ${observer}`;
    }
    VerifyNumber(observer.latitude);
    VerifyNumber(observer.longitude);
    VerifyNumber(observer.height);
    if (observer.latitude < -90 || observer.latitude > 90) {
      throw `Latitude ${observer.latitude} is out of range. Must be -90..+90.`;
    }
    return observer;
  }
  var Observer = class {
    constructor(latitude, longitude, height) {
      this.latitude = latitude;
      this.longitude = longitude;
      this.height = height;
      VerifyObserver(this);
    }
  };
  function Equator(body, date, observer, ofdate, aberration) {
    VerifyObserver(observer);
    VerifyBoolean(ofdate);
    VerifyBoolean(aberration);
    const time = MakeTime(date);
    const gc_observer = geo_pos(time, observer);
    const gc = GeoVector(body, time, aberration);
    const j2000 = [
      gc.x - gc_observer[0],
      gc.y - gc_observer[1],
      gc.z - gc_observer[2]
    ];
    if (!ofdate)
      return vector2radec(j2000, time);
    const datevect = gyration(j2000, time, PrecessDirection.From2000);
    return vector2radec(datevect, time);
  }
  function GeoMoon(date) {
    const time = MakeTime(date);
    const moon = CalcMoon(time);
    const dist_cos_lat = moon.distance_au * Math.cos(moon.geo_eclip_lat);
    const gepos = [
      dist_cos_lat * Math.cos(moon.geo_eclip_lon),
      dist_cos_lat * Math.sin(moon.geo_eclip_lon),
      moon.distance_au * Math.sin(moon.geo_eclip_lat)
    ];
    const mpos1 = ecl2equ_vec(time, gepos);
    const mpos2 = precession(mpos1, time, PrecessDirection.Into2000);
    return new Vector(mpos2[0], mpos2[1], mpos2[2], time);
  }
  function GeoMoonState(date) {
    const time = MakeTime(date);
    const dt = 1e-5;
    const t1 = time.AddDays(-dt);
    const t2 = time.AddDays(+dt);
    const r1 = GeoMoon(t1);
    const r2 = GeoMoon(t2);
    return new StateVector((r1.x + r2.x) / 2, (r1.y + r2.y) / 2, (r1.z + r2.z) / 2, (r2.x - r1.x) / (2 * dt), (r2.y - r1.y) / (2 * dt), (r2.z - r1.z) / (2 * dt), time);
  }
  function GeoEmbState(date) {
    const time = MakeTime(date);
    const s2 = GeoMoonState(time);
    const d2 = 1 + EARTH_MOON_MASS_RATIO;
    return new StateVector(s2.x / d2, s2.y / d2, s2.z / d2, s2.vx / d2, s2.vy / d2, s2.vz / d2, time);
  }
  function VsopFormula(formula, t2, clamp_angle) {
    let tpower = 1;
    let coord = 0;
    for (let series of formula) {
      let sum = 0;
      for (let [ampl, phas, freq] of series)
        sum += ampl * Math.cos(phas + t2 * freq);
      let incr = tpower * sum;
      if (clamp_angle)
        incr %= PI2;
      coord += incr;
      tpower *= t2;
    }
    return coord;
  }
  function VsopDeriv(formula, t2) {
    let tpower = 1;
    let dpower = 0;
    let deriv = 0;
    let s2 = 0;
    for (let series of formula) {
      let sin_sum = 0;
      let cos_sum = 0;
      for (let [ampl, phas, freq] of series) {
        let angle = phas + t2 * freq;
        sin_sum += ampl * freq * Math.sin(angle);
        if (s2 > 0)
          cos_sum += ampl * Math.cos(angle);
      }
      deriv += s2 * dpower * cos_sum - tpower * sin_sum;
      dpower = tpower;
      tpower *= t2;
      ++s2;
    }
    return deriv;
  }
  var DAYS_PER_MILLENNIUM = 365250;
  var LON_INDEX = 0;
  var LAT_INDEX = 1;
  var RAD_INDEX = 2;
  function VsopRotate(eclip) {
    return new TerseVector(eclip[0] + 44036e-11 * eclip[1] - 190919e-12 * eclip[2], -479966e-12 * eclip[0] + 0.917482137087 * eclip[1] - 0.397776982902 * eclip[2], 0.397776982902 * eclip[1] + 0.917482137087 * eclip[2]);
  }
  function VsopSphereToRect(lon, lat, radius) {
    const r_coslat = radius * Math.cos(lat);
    const coslon = Math.cos(lon);
    const sinlon = Math.sin(lon);
    return [
      r_coslat * coslon,
      r_coslat * sinlon,
      radius * Math.sin(lat)
    ];
  }
  function CalcVsop(model, time) {
    const t2 = time.tt / DAYS_PER_MILLENNIUM;
    const lon = VsopFormula(model[LON_INDEX], t2, true);
    const lat = VsopFormula(model[LAT_INDEX], t2, false);
    const rad = VsopFormula(model[RAD_INDEX], t2, false);
    const eclip = VsopSphereToRect(lon, lat, rad);
    return VsopRotate(eclip).ToAstroVector(time);
  }
  function CalcVsopPosVel(model, tt) {
    const t2 = tt / DAYS_PER_MILLENNIUM;
    const lon = VsopFormula(model[LON_INDEX], t2, true);
    const lat = VsopFormula(model[LAT_INDEX], t2, false);
    const rad = VsopFormula(model[RAD_INDEX], t2, false);
    const dlon_dt = VsopDeriv(model[LON_INDEX], t2);
    const dlat_dt = VsopDeriv(model[LAT_INDEX], t2);
    const drad_dt = VsopDeriv(model[RAD_INDEX], t2);
    const coslon = Math.cos(lon);
    const sinlon = Math.sin(lon);
    const coslat = Math.cos(lat);
    const sinlat = Math.sin(lat);
    const vx = +(drad_dt * coslat * coslon) - rad * sinlat * coslon * dlat_dt - rad * coslat * sinlon * dlon_dt;
    const vy = +(drad_dt * coslat * sinlon) - rad * sinlat * sinlon * dlat_dt + rad * coslat * coslon * dlon_dt;
    const vz = +(drad_dt * sinlat) + rad * coslat * dlat_dt;
    const eclip_pos = VsopSphereToRect(lon, lat, rad);
    const eclip_vel = [
      vx / DAYS_PER_MILLENNIUM,
      vy / DAYS_PER_MILLENNIUM,
      vz / DAYS_PER_MILLENNIUM
    ];
    const equ_pos = VsopRotate(eclip_pos);
    const equ_vel = VsopRotate(eclip_vel);
    return new body_state_t(tt, equ_pos, equ_vel);
  }
  function AdjustBarycenter(ssb, time, body, pmass) {
    const shift = pmass / (pmass + SUN_GM);
    const planet = CalcVsop(vsop[body], time);
    ssb.x += shift * planet.x;
    ssb.y += shift * planet.y;
    ssb.z += shift * planet.z;
  }
  function CalcSolarSystemBarycenter(time) {
    const ssb = new Vector(0, 0, 0, time);
    AdjustBarycenter(ssb, time, Body.Jupiter, JUPITER_GM);
    AdjustBarycenter(ssb, time, Body.Saturn, SATURN_GM);
    AdjustBarycenter(ssb, time, Body.Uranus, URANUS_GM);
    AdjustBarycenter(ssb, time, Body.Neptune, NEPTUNE_GM);
    return ssb;
  }
  var PLUTO_NUM_STATES = 51;
  var PLUTO_TIME_STEP = 29200;
  var PLUTO_DT = 146;
  var PLUTO_NSTEPS = 201;
  var PlutoStateTable = [
    [-73e4, [-26.118207232108, -14.376168177825, 3.384402515299], [0.0016339372163656, -0.0027861699588508, -0.0013585880229445]],
    [-700800, [41.974905202127, -0.448502952929, -12.770351505989], [73458569351457e-17, 0.0022785014891658, 48619778602049e-17]],
    [-671600, [14.706930780744, 44.269110540027, 9.353698474772], [-0.00210001479998, 22295915939915e-17, 70143443551414e-17]],
    [-642400, [-29.441003929957, -6.43016153057, 6.858481011305], [84495803960544e-17, -0.0030783914758711, -0.0012106305981192]],
    [-613200, [39.444396946234, -6.557989760571, -13.913760296463], [0.0011480029005873, 0.0022400006880665, 35168075922288e-17]],
    [-584e3, [20.2303809507, 43.266966657189, 7.382966091923], [-0.0019754081700585, 53457141292226e-17, 75929169129793e-17]],
    [-554800, [-30.65832536462, 2.093818874552, 9.880531138071], [61010603013347e-18, -0.0031326500935382, -99346125151067e-17]],
    [-525600, [35.737703251673, -12.587706024764, -14.677847247563], [0.0015802939375649, 0.0021347678412429, 19074436384343e-17]],
    [-496400, [25.466295188546, 41.367478338417, 5.216476873382], [-0.0018054401046468, 8328308359951e-16, 80260156912107e-17]],
    [-467200, [-29.847174904071, 10.636426313081, 12.297904180106], [-63257063052907e-17, -0.0029969577578221, -74476074151596e-17]],
    [-438e3, [30.774692107687, -18.236637015304, -14.945535879896], [0.0020113162005465, 0.0019353827024189, -20937793168297e-19]],
    [-408800, [30.243153324028, 38.656267888503, 2.938501750218], [-0.0016052508674468, 0.0011183495337525, 83333973416824e-17]],
    [-379600, [-27.288984772533, 18.643162147874, 14.023633623329], [-0.0011856388898191, -0.0027170609282181, -49015526126399e-17]],
    [-350400, [24.519605196774, -23.245756064727, -14.626862367368], [0.0024322321483154, 0.0016062008146048, -23369181613312e-17]],
    [-321200, [34.505274805875, 35.125338586954, 0.557361475637], [-0.0013824391637782, 0.0013833397561817, 84823598806262e-17]],
    [-292e3, [-23.275363915119, 25.818514298769, 15.055381588598], [-0.0016062295460975, -0.0023395961498533, -24377362639479e-17]],
    [-262800, [17.050384798092, -27.180376290126, -13.608963321694], [0.0028175521080578, 0.0011358749093955, -49548725258825e-17]],
    [-233600, [38.093671910285, 30.880588383337, -1.843688067413], [-0.0011317697153459, 0.0016128814698472, 84177586176055e-17]],
    [-204400, [-18.197852930878, 31.932869934309, 15.438294826279], [-0.0019117272501813, -0.0019146495909842, -19657304369835e-18]],
    [-175200, [8.528924039997, -29.618422200048, -11.805400994258], [0.0031034370787005, 5139363329243e-16, -77293066202546e-17]],
    [-146e3, [40.94685725864, 25.904973592021, -4.256336240499], [-83652705194051e-17, 0.0018129497136404, 8156422827306e-16]],
    [-116800, [-12.326958895325, 36.881883446292, 15.217158258711], [-0.0021166103705038, -0.001481442003599, 17401209844705e-17]],
    [-87600, [-0.633258375909, -30.018759794709, -9.17193287495], [0.0032016994581737, -25279858672148e-17, -0.0010411088271861]],
    [-58400, [42.936048423883, 20.344685584452, -6.588027007912], [-50525450073192e-17, 0.0019910074335507, 77440196540269e-17]],
    [-29200, [-5.975910552974, 40.61180995846, 14.470131723673], [-0.0022184202156107, -0.0010562361130164, 33652250216211e-17]],
    [0, [-9.875369580774, -27.978926224737, -5.753711824704], [0.0030287533248818, -0.0011276087003636, -0.0012651326732361]],
    [29200, [43.958831986165, 14.214147973292, -8.808306227163], [-14717608981871e-17, 0.0021404187242141, 71486567806614e-17]],
    [58400, [0.67813676352, 43.094461639362, 13.243238780721], [-0.0022358226110718, -63233636090933e-17, 47664798895648e-17]],
    [87600, [-18.282602096834, -23.30503958666, -1.766620508028], [0.0025567245263557, -0.0019902940754171, -0.0013943491701082]],
    [116800, [43.873338744526, 7.700705617215, -10.814273666425], [23174803055677e-17, 0.0022402163127924, 62988756452032e-17]],
    [146e3, [7.392949027906, 44.382678951534, 11.629500214854], [-0.002193281545383, -21751799585364e-17, 59556516201114e-17]],
    [175200, [-24.981690229261, -16.204012851426, 2.466457544298], [0.001819398914958, -0.0026765419531201, -0.0013848283502247]],
    [204400, [42.530187039511, 0.845935508021, -12.554907527683], [65059779150669e-17, 0.0022725657282262, 51133743202822e-17]],
    [233600, [13.999526486822, 44.462363044894, 9.669418486465], [-0.0021079296569252, 17533423831993e-17, 69128485798076e-17]],
    [262800, [-29.184024803031, -7.371243995762, 6.493275957928], [93581363109681e-17, -0.0030610357109184, -0.0012364201089345]],
    [292e3, [39.831980671753, -6.078405766765, -13.909815358656], [0.0011117769689167, 0.0022362097830152, 36230548231153e-17]],
    [321200, [20.294955108476, 43.417190420251, 7.450091985932], [-0.0019742157451535, 53102050468554e-17, 75938408813008e-17]],
    [350400, [-30.66999230216, 2.318743558955, 9.973480913858], [45605107450676e-18, -0.0031308219926928, -99066533301924e-17]],
    [379600, [35.626122155983, -12.897647509224, -14.777586508444], [0.0016015684949743, 0.0021171931182284, 18002516202204e-17]],
    [408800, [26.133186148561, 41.232139187599, 5.00640132622], [-0.0017857704419579, 86046232702817e-17, 80614690298954e-17]],
    [438e3, [-29.57674022923, 11.863535943587, 12.631323039872], [-72292830060955e-17, -0.0029587820140709, -708242964503e-15]],
    [467200, [29.910805787391, -19.159019294, -15.013363865194], [0.0020871080437997, 0.0018848372554514, -38528655083926e-18]],
    [496400, [31.375957451819, 38.050372720763, 2.433138343754], [-0.0015546055556611, 0.0011699815465629, 83565439266001e-17]],
    [525600, [-26.360071336928, 20.662505904952, 14.414696258958], [-0.0013142373118349, -0.0026236647854842, -42542017598193e-17]],
    [554800, [22.599441488648, -24.508879898306, -14.484045731468], [0.0025454108304806, 0.0014917058755191, -30243665086079e-17]],
    [584e3, [35.877864013014, 33.894226366071, -0.224524636277], [-0.0012941245730845, 0.0014560427668319, 84762160640137e-17]],
    [613200, [-21.538149762417, 28.204068269761, 15.321973799534], [-0.001731211740901, -0.0021939631314577, -1631691327518e-16]],
    [642400, [13.971521374415, -28.339941764789, -13.083792871886], [0.0029334630526035, 91860931752944e-17, -59939422488627e-17]],
    [671600, [39.526942044143, 28.93989736011, -2.872799527539], [-0.0010068481658095, 0.001702113288809, 83578230511981e-17]],
    [700800, [-15.576200701394, 34.399412961275, 15.466033737854], [-0.0020098814612884, -0.0017191109825989, 70414782780416e-18]],
    [73e4, [4.24325283709, -30.118201690825, -10.707441231349], [0.0031725847067411, 1609846120227e-16, -90672150593868e-17]]
  ];
  var TerseVector = class _TerseVector {
    constructor(x, y2, z) {
      this.x = x;
      this.y = y2;
      this.z = z;
    }
    clone() {
      return new _TerseVector(this.x, this.y, this.z);
    }
    ToAstroVector(t2) {
      return new Vector(this.x, this.y, this.z, t2);
    }
    static zero() {
      return new _TerseVector(0, 0, 0);
    }
    quadrature() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    add(other) {
      return new _TerseVector(this.x + other.x, this.y + other.y, this.z + other.z);
    }
    sub(other) {
      return new _TerseVector(this.x - other.x, this.y - other.y, this.z - other.z);
    }
    incr(other) {
      this.x += other.x;
      this.y += other.y;
      this.z += other.z;
    }
    decr(other) {
      this.x -= other.x;
      this.y -= other.y;
      this.z -= other.z;
    }
    mul(scalar) {
      return new _TerseVector(scalar * this.x, scalar * this.y, scalar * this.z);
    }
    div(scalar) {
      return new _TerseVector(this.x / scalar, this.y / scalar, this.z / scalar);
    }
    mean(other) {
      return new _TerseVector((this.x + other.x) / 2, (this.y + other.y) / 2, (this.z + other.z) / 2);
    }
    neg() {
      return new _TerseVector(-this.x, -this.y, -this.z);
    }
  };
  var body_state_t = class _body_state_t {
    constructor(tt, r2, v2) {
      this.tt = tt;
      this.r = r2;
      this.v = v2;
    }
    clone() {
      return new _body_state_t(this.tt, this.r, this.v);
    }
    sub(other) {
      return new _body_state_t(this.tt, this.r.sub(other.r), this.v.sub(other.v));
    }
  };
  function BodyStateFromTable(entry) {
    let [tt, [rx, ry, rz], [vx, vy, vz]] = entry;
    return new body_state_t(tt, new TerseVector(rx, ry, rz), new TerseVector(vx, vy, vz));
  }
  function AdjustBarycenterPosVel(ssb, tt, body, planet_gm) {
    const shift = planet_gm / (planet_gm + SUN_GM);
    const planet = CalcVsopPosVel(vsop[body], tt);
    ssb.r.incr(planet.r.mul(shift));
    ssb.v.incr(planet.v.mul(shift));
    return planet;
  }
  function AccelerationIncrement(small_pos, gm, major_pos) {
    const delta = major_pos.sub(small_pos);
    const r2 = delta.quadrature();
    return delta.mul(gm / (r2 * Math.sqrt(r2)));
  }
  var major_bodies_t = class {
    constructor(tt) {
      let ssb = new body_state_t(tt, new TerseVector(0, 0, 0), new TerseVector(0, 0, 0));
      this.Jupiter = AdjustBarycenterPosVel(ssb, tt, Body.Jupiter, JUPITER_GM);
      this.Saturn = AdjustBarycenterPosVel(ssb, tt, Body.Saturn, SATURN_GM);
      this.Uranus = AdjustBarycenterPosVel(ssb, tt, Body.Uranus, URANUS_GM);
      this.Neptune = AdjustBarycenterPosVel(ssb, tt, Body.Neptune, NEPTUNE_GM);
      this.Jupiter.r.decr(ssb.r);
      this.Jupiter.v.decr(ssb.v);
      this.Saturn.r.decr(ssb.r);
      this.Saturn.v.decr(ssb.v);
      this.Uranus.r.decr(ssb.r);
      this.Uranus.v.decr(ssb.v);
      this.Neptune.r.decr(ssb.r);
      this.Neptune.v.decr(ssb.v);
      this.Sun = new body_state_t(tt, ssb.r.mul(-1), ssb.v.mul(-1));
    }
    Acceleration(pos) {
      let acc = AccelerationIncrement(pos, SUN_GM, this.Sun.r);
      acc.incr(AccelerationIncrement(pos, JUPITER_GM, this.Jupiter.r));
      acc.incr(AccelerationIncrement(pos, SATURN_GM, this.Saturn.r));
      acc.incr(AccelerationIncrement(pos, URANUS_GM, this.Uranus.r));
      acc.incr(AccelerationIncrement(pos, NEPTUNE_GM, this.Neptune.r));
      return acc;
    }
  };
  var body_grav_calc_t = class _body_grav_calc_t {
    constructor(tt, r2, v2, a2) {
      this.tt = tt;
      this.r = r2;
      this.v = v2;
      this.a = a2;
    }
    clone() {
      return new _body_grav_calc_t(this.tt, this.r.clone(), this.v.clone(), this.a.clone());
    }
  };
  var grav_sim_t = class {
    constructor(bary, grav) {
      this.bary = bary;
      this.grav = grav;
    }
  };
  function UpdatePosition(dt, r2, v2, a2) {
    return new TerseVector(r2.x + dt * (v2.x + dt * a2.x / 2), r2.y + dt * (v2.y + dt * a2.y / 2), r2.z + dt * (v2.z + dt * a2.z / 2));
  }
  function UpdateVelocity(dt, v2, a2) {
    return new TerseVector(v2.x + dt * a2.x, v2.y + dt * a2.y, v2.z + dt * a2.z);
  }
  function GravSim(tt2, calc1) {
    const dt = tt2 - calc1.tt;
    const bary2 = new major_bodies_t(tt2);
    const approx_pos = UpdatePosition(dt, calc1.r, calc1.v, calc1.a);
    const mean_acc = bary2.Acceleration(approx_pos).mean(calc1.a);
    const pos = UpdatePosition(dt, calc1.r, calc1.v, mean_acc);
    const vel = calc1.v.add(mean_acc.mul(dt));
    const acc = bary2.Acceleration(pos);
    const grav = new body_grav_calc_t(tt2, pos, vel, acc);
    return new grav_sim_t(bary2, grav);
  }
  var pluto_cache = [];
  function ClampIndex(frac, nsteps) {
    const index = Math.floor(frac);
    if (index < 0)
      return 0;
    if (index >= nsteps)
      return nsteps - 1;
    return index;
  }
  function GravFromState(entry) {
    const state = BodyStateFromTable(entry);
    const bary = new major_bodies_t(state.tt);
    const r2 = state.r.add(bary.Sun.r);
    const v2 = state.v.add(bary.Sun.v);
    const a2 = bary.Acceleration(r2);
    const grav = new body_grav_calc_t(state.tt, r2, v2, a2);
    return new grav_sim_t(bary, grav);
  }
  function GetSegment(cache, tt) {
    const t0 = PlutoStateTable[0][0];
    if (tt < t0 || tt > PlutoStateTable[PLUTO_NUM_STATES - 1][0]) {
      return null;
    }
    const seg_index = ClampIndex((tt - t0) / PLUTO_TIME_STEP, PLUTO_NUM_STATES - 1);
    if (!cache[seg_index]) {
      const seg = cache[seg_index] = [];
      seg[0] = GravFromState(PlutoStateTable[seg_index]).grav;
      seg[PLUTO_NSTEPS - 1] = GravFromState(PlutoStateTable[seg_index + 1]).grav;
      let i2;
      let step_tt = seg[0].tt;
      for (i2 = 1; i2 < PLUTO_NSTEPS - 1; ++i2)
        seg[i2] = GravSim(step_tt += PLUTO_DT, seg[i2 - 1]).grav;
      step_tt = seg[PLUTO_NSTEPS - 1].tt;
      var reverse = [];
      reverse[PLUTO_NSTEPS - 1] = seg[PLUTO_NSTEPS - 1];
      for (i2 = PLUTO_NSTEPS - 2; i2 > 0; --i2)
        reverse[i2] = GravSim(step_tt -= PLUTO_DT, reverse[i2 + 1]).grav;
      for (i2 = PLUTO_NSTEPS - 2; i2 > 0; --i2) {
        const ramp = i2 / (PLUTO_NSTEPS - 1);
        seg[i2].r = seg[i2].r.mul(1 - ramp).add(reverse[i2].r.mul(ramp));
        seg[i2].v = seg[i2].v.mul(1 - ramp).add(reverse[i2].v.mul(ramp));
        seg[i2].a = seg[i2].a.mul(1 - ramp).add(reverse[i2].a.mul(ramp));
      }
    }
    return cache[seg_index];
  }
  function CalcPlutoOneWay(entry, target_tt, dt) {
    let sim = GravFromState(entry);
    const n2 = Math.ceil((target_tt - sim.grav.tt) / dt);
    for (let i2 = 0; i2 < n2; ++i2)
      sim = GravSim(i2 + 1 === n2 ? target_tt : sim.grav.tt + dt, sim.grav);
    return sim;
  }
  function CalcPluto(time, helio) {
    let r2, v2, bary;
    const seg = GetSegment(pluto_cache, time.tt);
    if (!seg) {
      let sim;
      if (time.tt < PlutoStateTable[0][0])
        sim = CalcPlutoOneWay(PlutoStateTable[0], time.tt, -PLUTO_DT);
      else
        sim = CalcPlutoOneWay(PlutoStateTable[PLUTO_NUM_STATES - 1], time.tt, +PLUTO_DT);
      r2 = sim.grav.r;
      v2 = sim.grav.v;
      bary = sim.bary;
    } else {
      const left = ClampIndex((time.tt - seg[0].tt) / PLUTO_DT, PLUTO_NSTEPS - 1);
      const s1 = seg[left];
      const s2 = seg[left + 1];
      const acc = s1.a.mean(s2.a);
      const ra = UpdatePosition(time.tt - s1.tt, s1.r, s1.v, acc);
      const va = UpdateVelocity(time.tt - s1.tt, s1.v, acc);
      const rb = UpdatePosition(time.tt - s2.tt, s2.r, s2.v, acc);
      const vb = UpdateVelocity(time.tt - s2.tt, s2.v, acc);
      const ramp = (time.tt - s1.tt) / PLUTO_DT;
      r2 = ra.mul(1 - ramp).add(rb.mul(ramp));
      v2 = va.mul(1 - ramp).add(vb.mul(ramp));
    }
    if (helio) {
      if (!bary)
        bary = new major_bodies_t(time.tt);
      r2 = r2.sub(bary.Sun.r);
      v2 = v2.sub(bary.Sun.v);
    }
    return new StateVector(r2.x, r2.y, r2.z, v2.x, v2.y, v2.z, time);
  }
  var Rotation_JUP_EQJ = new RotationMatrix([
    [0.999432765338654, -0.0336771074697641, 0],
    [0.0303959428906285, 0.902057912352809, 0.430543388542295],
    [-0.0144994559663353, -0.430299169409101, 0.902569881273754]
  ]);
  function HelioVector(body, date) {
    var time = MakeTime(date);
    if (body in vsop)
      return CalcVsop(vsop[body], time);
    if (body === Body.Pluto) {
      const p2 = CalcPluto(time, true);
      return new Vector(p2.x, p2.y, p2.z, time);
    }
    if (body === Body.Sun)
      return new Vector(0, 0, 0, time);
    if (body === Body.Moon) {
      var e2 = CalcVsop(vsop.Earth, time);
      var m2 = GeoMoon(time);
      return new Vector(e2.x + m2.x, e2.y + m2.y, e2.z + m2.z, time);
    }
    if (body === Body.EMB) {
      const e3 = CalcVsop(vsop.Earth, time);
      const m3 = GeoMoon(time);
      const denom = 1 + EARTH_MOON_MASS_RATIO;
      return new Vector(e3.x + m3.x / denom, e3.y + m3.y / denom, e3.z + m3.z / denom, time);
    }
    if (body === Body.SSB)
      return CalcSolarSystemBarycenter(time);
    const star = UserDefinedStar(body);
    if (star) {
      const sphere = new Spherical(star.dec, 15 * star.ra, star.dist);
      return VectorFromSphere(sphere, time);
    }
    throw `HelioVector: Unknown body "${body}"`;
  }
  function CorrectLightTravel(func, time) {
    let ltime = time;
    let dt = 0;
    for (let iter = 0; iter < 10; ++iter) {
      const pos = func(ltime);
      const lt = pos.Length() / C_AUDAY;
      if (lt > 1)
        throw `Object is too distant for light-travel solver.`;
      const ltime2 = time.AddDays(-lt);
      dt = Math.abs(ltime2.tt - ltime.tt);
      if (dt < 1e-9)
        return pos;
      ltime = ltime2;
    }
    throw `Light-travel time solver did not converge: dt = ${dt}`;
  }
  var BodyPosition = class {
    constructor(observerBody, targetBody, aberration, observerPos) {
      this.observerBody = observerBody;
      this.targetBody = targetBody;
      this.aberration = aberration;
      this.observerPos = observerPos;
    }
    Position(time) {
      if (this.aberration) {
        this.observerPos = HelioVector(this.observerBody, time);
      } else {
      }
      const targetPos = HelioVector(this.targetBody, time);
      return new Vector(targetPos.x - this.observerPos.x, targetPos.y - this.observerPos.y, targetPos.z - this.observerPos.z, time);
    }
  };
  function BackdatePosition(date, observerBody, targetBody, aberration) {
    VerifyBoolean(aberration);
    const time = MakeTime(date);
    if (UserDefinedStar(targetBody)) {
      const tvec = HelioVector(targetBody, time);
      if (aberration) {
        const ostate = HelioState(observerBody, time);
        const rvec = new Vector(tvec.x - ostate.x, tvec.y - ostate.y, tvec.z - ostate.z, time);
        const s2 = C_AUDAY / rvec.Length();
        return new Vector(rvec.x + ostate.vx / s2, rvec.y + ostate.vy / s2, rvec.z + ostate.vz / s2, time);
      }
      const ovec = HelioVector(observerBody, time);
      return new Vector(tvec.x - ovec.x, tvec.y - ovec.y, tvec.z - ovec.z, time);
    }
    let observerPos;
    if (aberration) {
      observerPos = new Vector(0, 0, 0, time);
    } else {
      observerPos = HelioVector(observerBody, time);
    }
    const bpos = new BodyPosition(observerBody, targetBody, aberration, observerPos);
    return CorrectLightTravel((t2) => bpos.Position(t2), time);
  }
  function GeoVector(body, date, aberration) {
    VerifyBoolean(aberration);
    const time = MakeTime(date);
    switch (body) {
      case Body.Earth:
        return new Vector(0, 0, 0, time);
      case Body.Moon:
        return GeoMoon(time);
      default:
        const vec = BackdatePosition(time, Body.Earth, body, aberration);
        vec.t = time;
        return vec;
    }
  }
  function ExportState(terse, time) {
    return new StateVector(terse.r.x, terse.r.y, terse.r.z, terse.v.x, terse.v.y, terse.v.z, time);
  }
  function HelioState(body, date) {
    const time = MakeTime(date);
    switch (body) {
      case Body.Sun:
        return new StateVector(0, 0, 0, 0, 0, 0, time);
      case Body.SSB:
        const bary = new major_bodies_t(time.tt);
        return new StateVector(-bary.Sun.r.x, -bary.Sun.r.y, -bary.Sun.r.z, -bary.Sun.v.x, -bary.Sun.v.y, -bary.Sun.v.z, time);
      case Body.Mercury:
      case Body.Venus:
      case Body.Earth:
      case Body.Mars:
      case Body.Jupiter:
      case Body.Saturn:
      case Body.Uranus:
      case Body.Neptune:
        const planet = CalcVsopPosVel(vsop[body], time.tt);
        return ExportState(planet, time);
      case Body.Pluto:
        return CalcPluto(time, true);
      case Body.Moon:
      case Body.EMB:
        const earth = CalcVsopPosVel(vsop.Earth, time.tt);
        const state = body == Body.Moon ? GeoMoonState(time) : GeoEmbState(time);
        return new StateVector(state.x + earth.r.x, state.y + earth.r.y, state.z + earth.r.z, state.vx + earth.v.x, state.vy + earth.v.y, state.vz + earth.v.z, time);
      default:
        if (UserDefinedStar(body)) {
          const vec = HelioVector(body, time);
          return new StateVector(vec.x, vec.y, vec.z, 0, 0, 0, time);
        }
        throw `HelioState: Unsupported body "${body}"`;
    }
  }
  function QuadInterp(tm, dt, fa, fm, fb) {
    let Q = (fb + fa) / 2 - fm;
    let R = (fb - fa) / 2;
    let S2 = fm;
    let x;
    if (Q == 0) {
      if (R == 0) {
        return null;
      }
      x = -S2 / R;
      if (x < -1 || x > 1)
        return null;
    } else {
      let u2 = R * R - 4 * Q * S2;
      if (u2 <= 0)
        return null;
      let ru = Math.sqrt(u2);
      let x1 = (-R + ru) / (2 * Q);
      let x2 = (-R - ru) / (2 * Q);
      if (-1 <= x1 && x1 <= 1) {
        if (-1 <= x2 && x2 <= 1)
          return null;
        x = x1;
      } else if (-1 <= x2 && x2 <= 1) {
        x = x2;
      } else {
        return null;
      }
    }
    let t2 = tm + x * dt;
    let df_dt = (2 * Q * x + R) / dt;
    return { t: t2, df_dt };
  }
  function Search(f2, t1, t2, options) {
    const dt_tolerance_seconds = VerifyNumber(options && options.dt_tolerance_seconds || 1);
    const dt_days = Math.abs(dt_tolerance_seconds / SECONDS_PER_DAY);
    let f1 = options && options.init_f1 || f2(t1);
    let f22 = options && options.init_f2 || f2(t2);
    let fmid = NaN;
    let iter = 0;
    let iter_limit = options && options.iter_limit || 20;
    let calc_fmid = true;
    while (true) {
      if (++iter > iter_limit)
        throw `Excessive iteration in Search()`;
      let tmid = InterpolateTime(t1, t2, 0.5);
      let dt = tmid.ut - t1.ut;
      if (Math.abs(dt) < dt_days) {
        return tmid;
      }
      if (calc_fmid)
        fmid = f2(tmid);
      else
        calc_fmid = true;
      let q = QuadInterp(tmid.ut, t2.ut - tmid.ut, f1, fmid, f22);
      if (q) {
        let tq = MakeTime(q.t);
        let fq = f2(tq);
        if (q.df_dt !== 0) {
          if (Math.abs(fq / q.df_dt) < dt_days) {
            return tq;
          }
          let dt_guess = 1.2 * Math.abs(fq / q.df_dt);
          if (dt_guess < dt / 10) {
            let tleft = tq.AddDays(-dt_guess);
            let tright = tq.AddDays(+dt_guess);
            if ((tleft.ut - t1.ut) * (tleft.ut - t2.ut) < 0) {
              if ((tright.ut - t1.ut) * (tright.ut - t2.ut) < 0) {
                let fleft = f2(tleft);
                let fright = f2(tright);
                if (fleft < 0 && fright >= 0) {
                  f1 = fleft;
                  f22 = fright;
                  t1 = tleft;
                  t2 = tright;
                  fmid = fq;
                  calc_fmid = false;
                  continue;
                }
              }
            }
          }
        }
      }
      if (f1 < 0 && fmid >= 0) {
        t2 = tmid;
        f22 = fmid;
        continue;
      }
      if (fmid < 0 && f22 >= 0) {
        t1 = tmid;
        f1 = fmid;
        continue;
      }
      return null;
    }
  }
  var AtmosphereInfo = class {
    constructor(pressure, temperature, density) {
      this.pressure = pressure;
      this.temperature = temperature;
      this.density = density;
    }
  };
  function Atmosphere(elevationMeters) {
    const P0 = 101325;
    const T0 = 288.15;
    const T1 = 216.65;
    if (!Number.isFinite(elevationMeters) || elevationMeters < -500 || elevationMeters > 1e5)
      throw `Invalid elevation: ${elevationMeters}`;
    let temperature;
    let pressure;
    if (elevationMeters <= 11e3) {
      temperature = T0 - 65e-4 * elevationMeters;
      pressure = P0 * Math.pow(T0 / temperature, -5.25577);
    } else if (elevationMeters <= 2e4) {
      temperature = T1;
      pressure = 22632 * Math.exp(-15768832e-11 * (elevationMeters - 11e3));
    } else {
      temperature = T1 + 1e-3 * (elevationMeters - 2e4);
      pressure = 5474.87 * Math.pow(T1 / temperature, 34.16319);
    }
    const density = pressure / temperature / (P0 / T0);
    return new AtmosphereInfo(pressure, temperature, density);
  }
  function HorizonDipAngle(observer, metersAboveGround) {
    const phi = observer.latitude * DEG2RAD;
    const sinphi = Math.sin(phi);
    const cosphi = Math.cos(phi);
    const c2 = 1 / Math.hypot(cosphi, sinphi * EARTH_FLATTENING);
    const s2 = c2 * (EARTH_FLATTENING * EARTH_FLATTENING);
    const ht_km = (observer.height - metersAboveGround) / 1e3;
    const ach = EARTH_EQUATORIAL_RADIUS_KM * c2 + ht_km;
    const ash = EARTH_EQUATORIAL_RADIUS_KM * s2 + ht_km;
    const radius_m = 1e3 * Math.hypot(ach * cosphi, ash * sinphi);
    const k = 0.175 * Math.pow(1 - 65e-4 / 283.15 * (observer.height - 2 / 3 * metersAboveGround), 3.256);
    return RAD2DEG * -(Math.sqrt(2 * (1 - k) * metersAboveGround / radius_m) / (1 - k));
  }
  function BodyRadiusAu(body) {
    switch (body) {
      case Body.Sun:
        return SUN_RADIUS_AU;
      case Body.Moon:
        return MOON_EQUATORIAL_RADIUS_AU;
      default:
        return 0;
    }
  }
  function SearchRiseSet(body, observer, direction, dateStart, limitDays, metersAboveGround = 0) {
    if (!Number.isFinite(metersAboveGround) || metersAboveGround < 0)
      throw `Invalid value for metersAboveGround: ${metersAboveGround}`;
    const body_radius_au = BodyRadiusAu(body);
    const atmos = Atmosphere(observer.height - metersAboveGround);
    const dip = HorizonDipAngle(observer, metersAboveGround);
    const altitude = dip - REFRACTION_NEAR_HORIZON * atmos.density;
    return InternalSearchAltitude(body, observer, direction, dateStart, limitDays, body_radius_au, altitude);
  }
  var AscentInfo = class {
    constructor(tx, ty, ax, ay) {
      this.tx = tx;
      this.ty = ty;
      this.ax = ax;
      this.ay = ay;
    }
  };
  function FindAscent(depth, altdiff, max_deriv_alt, t1, t2, a1, a2) {
    if (a1 < 0 && a2 >= 0) {
      return new AscentInfo(t1, t2, a1, a2);
    }
    if (a1 >= 0 && a2 < 0) {
      return null;
    }
    if (depth > 17) {
      throw `Excessive recursion in rise/set ascent search.`;
    }
    const dt = t2.ut - t1.ut;
    if (dt * SECONDS_PER_DAY < 1)
      return null;
    const da = Math.min(Math.abs(a1), Math.abs(a2));
    if (da > max_deriv_alt * (dt / 2)) {
      return null;
    }
    const tmid = new AstroTime((t1.ut + t2.ut) / 2);
    const amid = altdiff(tmid);
    return FindAscent(1 + depth, altdiff, max_deriv_alt, t1, tmid, a1, amid) || FindAscent(1 + depth, altdiff, max_deriv_alt, tmid, t2, amid, a2);
  }
  function MaxAltitudeSlope(body, latitude) {
    if (latitude < -90 || latitude > 90)
      throw `Invalid geographic latitude: ${latitude}`;
    let deriv_ra;
    let deriv_dec;
    switch (body) {
      case Body.Moon:
        deriv_ra = 4.5;
        deriv_dec = 8.2;
        break;
      case Body.Sun:
        deriv_ra = 0.8;
        deriv_dec = 0.5;
        break;
      case Body.Mercury:
        deriv_ra = -1.6;
        deriv_dec = 1;
        break;
      case Body.Venus:
        deriv_ra = -0.8;
        deriv_dec = 0.6;
        break;
      case Body.Mars:
        deriv_ra = -0.5;
        deriv_dec = 0.4;
        break;
      case Body.Jupiter:
      case Body.Saturn:
      case Body.Uranus:
      case Body.Neptune:
      case Body.Pluto:
        deriv_ra = -0.2;
        deriv_dec = 0.2;
        break;
      case Body.Star1:
      case Body.Star2:
      case Body.Star3:
      case Body.Star4:
      case Body.Star5:
      case Body.Star6:
      case Body.Star7:
      case Body.Star8:
        deriv_ra = -8e-3;
        deriv_dec = 8e-3;
        break;
      default:
        throw `Body not allowed for altitude search: ${body}`;
    }
    const latrad = DEG2RAD * latitude;
    return Math.abs((360 / SOLAR_DAYS_PER_SIDEREAL_DAY - deriv_ra) * Math.cos(latrad)) + Math.abs(deriv_dec * Math.sin(latrad));
  }
  function InternalSearchAltitude(body, observer, direction, dateStart, limitDays, bodyRadiusAu, targetAltitude) {
    VerifyObserver(observer);
    VerifyNumber(limitDays);
    VerifyNumber(bodyRadiusAu);
    VerifyNumber(targetAltitude);
    if (targetAltitude < -90 || targetAltitude > 90)
      throw `Invalid target altitude angle: ${targetAltitude}`;
    const RISE_SET_DT = 0.42;
    const max_deriv_alt = MaxAltitudeSlope(body, observer.latitude);
    function altdiff(time) {
      const ofdate = Equator(body, time, observer, true, true);
      const hor = Horizon(time, observer, ofdate.ra, ofdate.dec);
      const altitude = hor.altitude + RAD2DEG * Math.asin(bodyRadiusAu / ofdate.dist);
      return direction * (altitude - targetAltitude);
    }
    const startTime = MakeTime(dateStart);
    let t1 = startTime;
    let t2 = startTime;
    let a1 = altdiff(t1);
    let a2 = a1;
    for (; ; ) {
      if (limitDays < 0) {
        t1 = t2.AddDays(-RISE_SET_DT);
        a1 = altdiff(t1);
      } else {
        t2 = t1.AddDays(+RISE_SET_DT);
        a2 = altdiff(t2);
      }
      const ascent = FindAscent(0, altdiff, max_deriv_alt, t1, t2, a1, a2);
      if (ascent) {
        const time = Search(altdiff, ascent.tx, ascent.ty, {
          dt_tolerance_seconds: 0.1,
          init_f1: ascent.ax,
          init_f2: ascent.ay
        });
        if (time) {
          if (limitDays < 0) {
            if (time.ut < startTime.ut + limitDays)
              return null;
          } else {
            if (time.ut > startTime.ut + limitDays)
              return null;
          }
          return time;
        }
        throw `Rise/set search failed after finding ascent: t1=${t1}, t2=${t2}, a1=${a1}, a2=${a2}`;
      }
      if (limitDays < 0) {
        if (t1.ut < startTime.ut + limitDays)
          return null;
        t2 = t1;
        a2 = a1;
      } else {
        if (t2.ut > startTime.ut + limitDays)
          return null;
        t1 = t2;
        a1 = a2;
      }
    }
  }
  var ApsisKind;
  (function(ApsisKind2) {
    ApsisKind2[ApsisKind2["Pericenter"] = 0] = "Pericenter";
    ApsisKind2[ApsisKind2["Apocenter"] = 1] = "Apocenter";
  })(ApsisKind || (ApsisKind = {}));
  function VectorFromSphere(sphere, time) {
    time = MakeTime(time);
    const radlat = sphere.lat * DEG2RAD;
    const radlon = sphere.lon * DEG2RAD;
    const rcoslat = sphere.dist * Math.cos(radlat);
    return new Vector(rcoslat * Math.cos(radlon), rcoslat * Math.sin(radlon), sphere.dist * Math.sin(radlat), time);
  }
  function Refraction(refraction, altitude) {
    let refr;
    VerifyNumber(altitude);
    if (altitude < -90 || altitude > 90)
      return 0;
    if (refraction === "normal" || refraction === "jplhor") {
      let hd = altitude;
      if (hd < -1)
        hd = -1;
      refr = 1.02 / Math.tan((hd + 10.3 / (hd + 5.11)) * DEG2RAD) / 60;
      if (refraction === "normal" && altitude < -1) {
        refr *= (altitude + 90) / 89;
      }
    } else if (!refraction) {
      refr = 0;
    } else {
      throw `Invalid refraction option: ${refraction}`;
    }
    return refr;
  }
  var EclipseKind;
  (function(EclipseKind2) {
    EclipseKind2["Penumbral"] = "penumbral";
    EclipseKind2["Partial"] = "partial";
    EclipseKind2["Annular"] = "annular";
    EclipseKind2["Total"] = "total";
  })(EclipseKind || (EclipseKind = {}));
  var NodeEventKind;
  (function(NodeEventKind2) {
    NodeEventKind2[NodeEventKind2["Invalid"] = 0] = "Invalid";
    NodeEventKind2[NodeEventKind2["Ascending"] = 1] = "Ascending";
    NodeEventKind2[NodeEventKind2["Descending"] = -1] = "Descending";
  })(NodeEventKind || (NodeEventKind = {}));

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/star-astronomy.js
  var ALLOWED_BODIES = /* @__PURE__ */ new Set([
    "Sun",
    "Moon",
    "Mercury",
    "Venus",
    "Mars",
    "Jupiter",
    "Saturn",
    "Uranus",
    "Neptune"
  ]);
  function prepareBody(object) {
    if (object.kind === "body") {
      if (!ALLOWED_BODIES.has(object.body)) throw new Error(`Objek ${object.body} tidak disokong.`);
      return object.body;
    }
    if (object.kind !== "star") throw new Error("Jenis objek langit tidak sah.");
    if (object.epoch !== "J2000") throw new Error("Koordinat bintang mesti menggunakan epoch J2000.");
    if (!Number.isFinite(object.ra) || object.ra < 0 || object.ra >= 24 || !Number.isFinite(object.dec) || object.dec < -90 || object.dec > 90) {
      throw new Error(`Koordinat ${object.name} tidak sah.`);
    }
    const distance = Number.isFinite(object.distanceLy) && object.distanceLy >= 1 ? object.distanceLy : 1e3;
    DefineStar(Body.Star1, object.ra, object.dec, distance);
    return Body.Star1;
  }
  function eventResult(event, timeZone) {
    if (!event) return null;
    return {
      iso: event.toString(),
      date: event.date,
      localDate: formatDateInZone(event.date, timeZone),
      localTime: formatTimeInZone(event.date, timeZone)
    };
  }
  function formatRaHours(value) {
    const rawSeconds = (Number(value) % 24 + 24) % 24 * 3600;
    const totalSeconds = Math.round(rawSeconds) % 86400;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds - hours * 3600) / 60);
    const seconds = totalSeconds - hours * 3600 - minutes * 60;
    return `${String(hours).padStart(2, "0")}j ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
  }
  function formatDeclination(value) {
    const number = Number(value);
    const sign = number < 0 ? "\u2212" : "+";
    const totalArcseconds = Math.round(Math.abs(number) * 3600);
    const degrees = Math.floor(totalArcseconds / 3600);
    const minutes = Math.floor((totalArcseconds - degrees * 3600) / 60);
    const seconds = totalArcseconds - degrees * 3600 - minutes * 60;
    return `${sign}${String(degrees).padStart(2, "0")}\xB0 ${String(minutes).padStart(2, "0")}\u2032 ${String(seconds).padStart(2, "0")}\u2033`;
  }
  function cardinalDirection(azimuth) {
    const directions = ["Utara", "Timur Laut", "Timur", "Tenggara", "Selatan", "Barat Daya", "Barat", "Barat Laut"];
    return directions[Math.round((Number(azimuth) % 360 + 360) % 360 / 45) % 8];
  }
  function calculateSkyObject(objectOrId, { location, date, time }) {
    var _a, _b;
    const object = typeof objectOrId === "string" ? skyObjectById(objectOrId) : objectOrId;
    if (!object) throw new Error("Pilih objek langit yang sah.");
    if (!location || !Number.isFinite(location.lat) || !Number.isFinite(location.lon)) {
      throw new Error("Lokasi tidak sah untuk kiraan langit.");
    }
    const timeZone = location.timeZone || "UTC";
    const instant = zonedDateTimeToUtc(date, time, timeZone);
    const observer = new Observer(location.lat, location.lon, (_a = location.elev) != null ? _a : 0);
    const body = prepareBody(object);
    const equatorial = Equator(body, instant, observer, true, true);
    const horizontal = Horizon(instant, observer, equatorial.ra, equatorial.dec, "normal");
    const rise = SearchRiseSet(body, observer, 1, instant, 1, 0);
    const set = SearchRiseSet(body, observer, -1, instant, 1, 0);
    return {
      object,
      location: {
        nama: location.nama,
        lat: location.lat,
        lon: location.lon,
        elev: (_b = location.elev) != null ? _b : 0,
        timeZone
      },
      requestedLocal: `${date} ${time} (${timeZone})`,
      utc: instant.toISOString(),
      equatorial: {
        raHours: equatorial.ra,
        decDegrees: equatorial.dec,
        frame: "true equator of date; topocentric"
      },
      horizontal: {
        azimuthDegrees: horizontal.azimuth,
        altitudeDegrees: horizontal.altitude,
        cardinal: cardinalDirection(horizontal.azimuth),
        refraction: "normal"
      },
      rise: eventResult(rise, timeZone),
      set: eventResult(set, timeZone),
      method: {
        engine: "Astronomy Engine 2.1.19",
        starEpoch: object.kind === "star" ? "J2000" : "not applicable",
        riseSetWindowHours: 24,
        horizon: "standard atmospheric refraction; no terrain or weather model",
        note: "Anggaran untuk pemerhatian amatur; bukan navigasi kapal atau ramalan cuaca."
      }
    };
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/stars-panel.js
  var byId = (id) => document.getElementById(id);
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== void 0) node.textContent = text;
    return node;
  }
  function objectOptionText(object) {
    if (object.kind === "body") {
      const traditional = object.traditional && object.traditional !== object.name ? ` (${object.traditional})` : "";
      return `${object.name}${traditional}`;
    }
    return `${object.name} \u2014 ${object.context || object.constellationName}`;
  }
  function eventText(event) {
    if (!event) return "Tiada dalam 24 jam";
    return `${event.localDate} \xB7 ${event.localTime}`;
  }
  function initStarsPanel({ getLocation, getDefaultDate }) {
    if (!byId("stars-panel")) return null;
    const readPanel = byId("stars-read");
    const usePanel = byId("stars-use");
    const readButton = byId("stars-mode-read");
    const useButton = byId("stars-mode-use");
    const objectSelect = byId("star-object");
    const dateInput2 = byId("star-date");
    const timeInput = byId("star-time");
    const form2 = byId("star-form");
    const status2 = byId("star-status");
    const resultBox = byId("star-result");
    const locationNote = byId("star-location-note");
    let mode = "read";
    function setStatus2(message, kind = "") {
      status2.textContent = message;
      status2.className = `status${kind ? ` ${kind}` : ""}`;
    }
    function safeLocation() {
      try {
        return getLocation();
      } catch {
        return null;
      }
    }
    function refreshContext() {
      const location = safeLocation();
      locationNote.textContent = location ? `Lokasi daripada borang app: ${location.nama} \xB7 ${location.lat.toFixed(4)}, ${location.lon.toFixed(4)} \xB7 ${location.timeZone}` : "Semak lokasi dan timezone dalam borang app sebelum kiraan.";
    }
    function switchMode(nextMode, focus = false) {
      mode = nextMode === "use" ? "use" : "read";
      const isRead = mode === "read";
      readPanel.hidden = !isRead;
      usePanel.hidden = isRead;
      readButton.setAttribute("aria-selected", String(isRead));
      useButton.setAttribute("aria-selected", String(!isRead));
      readButton.tabIndex = isRead ? 0 : -1;
      useButton.tabIndex = isRead ? -1 : 0;
      if (focus) (isRead ? readButton : useButton).focus();
      if (!isRead) refreshContext();
    }
    function populateObjects() {
      objectSelect.replaceChildren();
      const groups = [
        ["classical", "Bintang 7 / jasad samawi klasik"],
        ["modern-planets", "Planet moden"],
        ["zodiac", "12 bintang wakil buruj/zodiak"],
        ["navigation", "Belantik, Bintang Tiga Beradik, Pari & Biduk"],
        ["bright", "Bintang terang lain"]
      ];
      for (const [group, label] of groups) {
        const objects = SKY_OBJECTS.filter((object) => object.group === group);
        if (!objects.length) continue;
        const optgroup = document.createElement("optgroup");
        optgroup.label = label;
        for (const object of objects) {
          const option = document.createElement("option");
          option.value = object.id;
          option.textContent = objectOptionText(object);
          optgroup.append(option);
        }
        objectSelect.append(optgroup);
      }
      objectSelect.value = "star-sirius";
    }
    function burujGlyph(id) {
      const svgNs = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNs, "svg");
      svg.setAttribute("viewBox", "0 0 48 48");
      svg.setAttribute("class", "buruj-glyph");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      const path = document.createElementNS(svgNs, "path");
      path.setAttribute("d", BURUJ_GLYPHS[id] || "");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.5");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.append(path);
      const sketch = document.createElementNS(svgNs, "path");
      sketch.setAttribute("d", BURUJ_GLYPHS[id] || "");
      sketch.setAttribute("fill", "none");
      sketch.setAttribute("stroke", "currentColor");
      sketch.setAttribute("stroke-width", "1.1");
      sketch.setAttribute("stroke-linecap", "round");
      sketch.setAttribute("stroke-linejoin", "round");
      sketch.setAttribute("opacity", "0.45");
      sketch.setAttribute("transform", "translate(0.6 -0.5)");
      svg.append(sketch);
      return svg;
    }
    function renderBuruj() {
      const list = byId("buruj-list");
      list.replaceChildren();
      BURUJ_12.forEach((item, index) => {
        const card = element("article", "buruj-card");
        card.append(element("span", "buruj-number", String(index + 1).padStart(2, "0")));
        card.append(burujGlyph(item.id));
        const copy = element("div", "buruj-copy");
        const title = element("h3", "", `${item.traditional} `);
        title.append(element("span", "", `(${item.modern} \u2014 ${item.malay})`));
        copy.append(title);
        copy.append(element("p", "buruj-meta", `IAU: ${item.iau} \xB7 Ejaan lain: ${item.variants}`));
        const star = skyObjectById(item.starId);
        const button = element("button", "button ghost buruj-use", `Guna bintang wakil: ${star.name}`);
        button.type = "button";
        button.dataset.starId = item.starId;
        copy.append(button);
        card.append(copy);
        list.append(card);
      });
    }
    function renderResult2(result) {
      const { object, location } = result;
      resultBox.hidden = false;
      byId("star-result-title").textContent = objectOptionText(object);
      byId("star-result-badge").textContent = object.kind === "star" ? "BINTANG \xB7 KOORDINAT J2000" : "JASAD SAMAWI";
      byId("star-result-context").textContent = `${location.nama} \xB7 ${result.requestedLocal}`;
      byId("star-altitude").textContent = `${result.horizontal.altitudeDegrees.toFixed(1)}\xB0`;
      byId("star-azimuth").textContent = `${result.horizontal.azimuthDegrees.toFixed(1)}\xB0 \xB7 ${result.horizontal.cardinal}`;
      byId("star-rise").textContent = eventText(result.rise);
      byId("star-set").textContent = eventText(result.set);
      const catalog = object.kind === "star" ? `Katalog J2000: RA ${object.ra.toFixed(6)}j, Dec ${object.dec.toFixed(6)}\xB0 \xB7 ${object.constellationName} \xB7 ${object.sourceId}` : `Objek: ${object.body}`;
      byId("star-coordinates").textContent = `RA/Dec of date: ${formatRaHours(result.equatorial.raHours)} / ${formatDeclination(result.equatorial.decDegrees)} \xB7 ${catalog}`;
      byId("star-details").textContent = JSON.stringify(result, null, 2);
    }
    function calculate2() {
      try {
        const location = getLocation();
        const result = calculateSkyObject(objectSelect.value, {
          location,
          date: dateInput2.value,
          time: timeInput.value
        });
        renderResult2(result);
        const missing = [result.rise, result.set].filter((event) => !event).length;
        setStatus2(
          missing ? `Dikira offline. ${missing === 2 ? "Tiada terbit/tenggelam" : "Satu kejadian"} tiada dalam 24 jam; semak latitude dan ufuk.` : "Dikira sepenuhnya pada peranti. Terbit/tenggelam ialah kejadian seterusnya dalam 24 jam.",
          missing ? "" : "success"
        );
        return result;
      } catch (error) {
        resultBox.hidden = true;
        setStatus2(error instanceof Error ? error.message : "Kiraan langit gagal. Semak input.", "error");
        return null;
      }
    }
    function setDefaults() {
      const location = safeLocation();
      const timeZone = (location == null ? void 0 : location.timeZone) || "UTC";
      dateInput2.value = (getDefaultDate == null ? void 0 : getDefaultDate()) || todayStringInZone(timeZone);
      timeInput.value = timeStringInZone(/* @__PURE__ */ new Date(), timeZone);
    }
    readButton.addEventListener("click", () => switchMode("read"));
    useButton.addEventListener("click", () => switchMode("use"));
    for (const button of [readButton, useButton]) {
      button.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        switchMode(mode === "read" ? "use" : "read", true);
      });
    }
    byId("buruj-list").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-star-id]");
      if (!button) return;
      objectSelect.value = button.dataset.starId;
      switchMode("use");
      calculate2();
    });
    form2.addEventListener("submit", (event) => {
      event.preventDefault();
      calculate2();
    });
    byId("star-use-now").addEventListener("click", () => {
      const location = safeLocation();
      if (location) {
        timeInput.value = timeStringInZone(/* @__PURE__ */ new Date(), location.timeZone);
        dateInput2.value = todayStringInZone(location.timeZone);
      }
      calculate2();
    });
    populateObjects();
    renderBuruj();
    setDefaults();
    refreshContext();
    switchMode("read");
    return {
      calculate: calculate2,
      refreshContext,
      switchMode,
      get mode() {
        return mode;
      }
    };
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/zodiac-zoom.js
  var ZOOM_MIN = 1;
  var ZOOM_MAX = 4;
  var ZOOM_STEP = 1.5;
  var DOUBLE_TAP_ZOOM = 2.5;
  var clamp = (v2, lo, hi) => Math.min(hi, Math.max(lo, v2));
  function clampView(view, width, height) {
    const s2 = clamp(view.s, ZOOM_MIN, ZOOM_MAX);
    const x = clamp(view.x, width * (1 - s2), 0);
    const y2 = clamp(view.y, height * (1 - s2), 0);
    return { s: s2, x, y: y2 };
  }
  function zoomAt(view, newS, px, py, width, height) {
    const s2 = clamp(newS, ZOOM_MIN, ZOOM_MAX);
    const cx = (px - view.x) / view.s;
    const cy = (py - view.y) / view.s;
    return clampView({ s: s2, x: px - cx * s2, y: py - cy * s2 }, width, height);
  }
  function anchorView(s2, cx, cy, px, py) {
    return { s: s2, x: px - cx * s2, y: py - cy * s2 };
  }
  function contentPoint(view, px, py) {
    return { x: (px - view.x) / view.s, y: (py - view.y) / view.s };
  }
  var reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function initZodiacZoom(doc = globalThis.document) {
    var _a;
    const figure = doc == null ? void 0 : doc.querySelector(".zodiac-map");
    const svg = figure == null ? void 0 : figure.querySelector(".zodiac-svg");
    if (!svg || figure.dataset.zoomReady) return null;
    figure.dataset.zoomReady = "1";
    const stage = doc.createElement("div");
    stage.className = "zodiac-stage";
    stage.tabIndex = 0;
    stage.setAttribute("role", "region");
    stage.setAttribute("aria-label", "Peta buruj boleh di-zum. Gunakan butang + dan \u2212, atau tekan + dan \u2212 pada papan kekunci.");
    svg.before(stage);
    stage.append(svg);
    const bar = doc.createElement("div");
    bar.className = "zodiac-zoom-bar";
    bar.innerHTML = '<button type="button" data-act="out" aria-label="Zum keluar">\u2212</button><button type="button" data-act="reset" aria-label="Set semula zum">100%</button><button type="button" data-act="in" aria-label="Zum masuk">+</button><span class="zodiac-zoom-hint">Tatal dengan Ctrl atau cubit untuk zum \xB7 seret untuk alih \xB7 dwi-klik untuk zum</span>';
    stage.after(bar);
    const btn = (act) => bar.querySelector(`[data-act="${act}"]`);
    let target = { s: 1, x: 0, y: 0 };
    let current = { ...target };
    let frame = 0;
    const size = () => ({ w: stage.clientWidth, h: stage.clientHeight });
    const local = (e2) => {
      const r2 = stage.getBoundingClientRect();
      return { x: e2.clientX - r2.left, y: e2.clientY - r2.top };
    };
    function paint() {
      frame = 0;
      const k = reducedMotion() ? 1 : 0.22;
      current = {
        s: current.s + (target.s - current.s) * k,
        x: current.x + (target.x - current.x) * k,
        y: current.y + (target.y - current.y) * k
      };
      const settled = Math.abs(current.s - target.s) < 5e-4 && Math.abs(current.x - target.x) < 0.2 && Math.abs(current.y - target.y) < 0.2;
      if (settled) current = { ...target };
      svg.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px) scale(${current.s.toFixed(4)})`;
      if (!settled) frame = requestAnimationFrame(paint);
    }
    function syncControls() {
      btn("reset").textContent = Math.round(target.s * 100) + "%";
      btn("in").disabled = target.s >= ZOOM_MAX - 1e-3;
      btn("out").disabled = target.s <= ZOOM_MIN + 1e-3;
      stage.classList.toggle("is-zoomed", target.s > ZOOM_MIN + 1e-3);
    }
    function go(next) {
      const { w: w2, h: h2 } = size();
      target = clampView(next, w2, h2);
      syncControls();
      if (!frame) frame = requestAnimationFrame(paint);
    }
    bar.addEventListener("click", (e2) => {
      var _a2;
      const act = (_a2 = e2.target.closest("[data-act]")) == null ? void 0 : _a2.dataset.act;
      if (!act) return;
      const { w: w2, h: h2 } = size();
      const cx = w2 / 2, cy = h2 / 2;
      if (act === "in") go(zoomAt(target, target.s * ZOOM_STEP, cx, cy, w2, h2));
      if (act === "out") go(zoomAt(target, target.s / ZOOM_STEP, cx, cy, w2, h2));
      if (act === "reset") go({ s: 1, x: 0, y: 0 });
    });
    stage.addEventListener("wheel", (e2) => {
      if (!(e2.ctrlKey || e2.metaKey)) return;
      e2.preventDefault();
      const { w: w2, h: h2 } = size();
      const dy = e2.deltaMode === 1 ? e2.deltaY * 16 : e2.deltaY;
      const p2 = local(e2);
      go(zoomAt(target, target.s * Math.exp(-dy * 25e-4), p2.x, p2.y, w2, h2));
    }, { passive: false });
    const pointers = /* @__PURE__ */ new Map();
    let drag = null;
    let pinch = null;
    const beginDrag = (view) => {
      const first = [...pointers.values()][0];
      drag = { x: first.x, y: first.y, view: { ...view } };
    };
    const beginPinch = () => {
      const [a2, b2] = [...pointers.values()];
      const mid = { x: (a2.x + b2.x) / 2, y: (a2.y + b2.y) / 2 };
      const dist = Math.hypot(a2.x - b2.x, a2.y - b2.y) || 1;
      const c2 = contentPoint(target, mid.x, mid.y);
      pinch = { dist, s0: target.s, mid, c: c2 };
    };
    stage.addEventListener("pointerdown", (e2) => {
      var _a2;
      if (e2.button > 0) return;
      (_a2 = stage.setPointerCapture) == null ? void 0 : _a2.call(stage, e2.pointerId);
      const p2 = local(e2);
      pointers.set(e2.pointerId, p2);
      if (pointers.size === 1) beginDrag(target);
      if (pointers.size === 2) {
        drag = null;
        beginPinch();
      }
    });
    stage.addEventListener("pointermove", (e2) => {
      if (!pointers.has(e2.pointerId)) return;
      const p2 = local(e2);
      pointers.set(e2.pointerId, p2);
      const { w: w2, h: h2 } = size();
      if (pointers.size === 2 && pinch) {
        const [a2, b2] = [...pointers.values()];
        const mid = { x: (a2.x + b2.x) / 2, y: (a2.y + b2.y) / 2 };
        const dist = Math.hypot(a2.x - b2.x, a2.y - b2.y) || 1;
        const s2 = pinch.s0 * (dist / pinch.dist);
        go(clampView(anchorView(clamp(s2, ZOOM_MIN, ZOOM_MAX), pinch.c.x, pinch.c.y, mid.x, mid.y), w2, h2));
      } else if (pointers.size === 1 && drag && target.s > ZOOM_MIN) {
        stage.classList.add("is-dragging");
        go({ s: target.s, x: drag.view.x + (p2.x - drag.x), y: drag.view.y + (p2.y - drag.y) });
      }
    });
    const endPointer = (e2) => {
      if (!pointers.has(e2.pointerId)) return;
      pointers.delete(e2.pointerId);
      pinch = null;
      if (pointers.size === 1) beginDrag(target);
      if (pointers.size === 0) {
        drag = null;
        stage.classList.remove("is-dragging");
      }
    };
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
    stage.addEventListener("dblclick", (e2) => {
      const { w: w2, h: h2 } = size();
      if (target.s > ZOOM_MIN + 1e-3) return go({ s: 1, x: 0, y: 0 });
      const p2 = local(e2);
      go(zoomAt(target, DOUBLE_TAP_ZOOM, p2.x, p2.y, w2, h2));
    });
    stage.addEventListener("keydown", (e2) => {
      const { w: w2, h: h2 } = size();
      const step = 40;
      const keys = {
        "+": () => go(zoomAt(target, target.s * ZOOM_STEP, w2 / 2, h2 / 2, w2, h2)),
        "=": () => go(zoomAt(target, target.s * ZOOM_STEP, w2 / 2, h2 / 2, w2, h2)),
        "-": () => go(zoomAt(target, target.s / ZOOM_STEP, w2 / 2, h2 / 2, w2, h2)),
        "0": () => go({ s: 1, x: 0, y: 0 }),
        ArrowLeft: () => go({ ...target, x: target.x + step }),
        ArrowRight: () => go({ ...target, x: target.x - step }),
        ArrowUp: () => go({ ...target, y: target.y + step }),
        ArrowDown: () => go({ ...target, y: target.y - step })
      };
      if (keys[e2.key]) {
        e2.preventDefault();
        keys[e2.key]();
      }
    });
    (_a = globalThis.addEventListener) == null ? void 0 : _a.call(globalThis, "resize", () => go(target));
    go({ s: 1, x: 0, y: 0 });
    return { get view() {
      return { ...target };
    }, reset: () => go({ s: 1, x: 0, y: 0 }) };
  }

  // ../../../../../../tmp/solat-pwa-xopou5kb/src/main.js
  var byId2 = (id) => document.getElementById(id);
  var form = byId2("settings-form");
  var presetSelect = byId2("preset");
  var methodSelect = byId2("method");
  var savedLocationSelect = byId2("saved-location");
  var deleteSavedButton = byId2("delete-saved-location");
  var saveLocationStatus = byId2("save-location-status");
  var dateInput = byId2("date");
  var timezoneInput = byId2("timezone");
  var status = byId2("status");
  var prayerKeys = Object.keys(PRAYER_LABELS);
  var currentLocation = loadLocation();
  var starsPanel = null;
  var timezoneUserEdited = false;
  function setStatus(message, kind = "") {
    status.textContent = message;
    status.className = `status${kind ? ` ${kind}` : ""}`;
  }
  function populatePresets() {
    const groups = /* @__PURE__ */ new Map();
    for (const preset of PRESETS) {
      const region = preset.region || "Lain-lain";
      if (!groups.has(region)) groups.set(region, []);
      groups.get(region).push(preset);
    }
    for (const [region, presets] of groups) {
      const group = document.createElement("optgroup");
      group.label = region;
      for (const preset of presets) {
        const option = document.createElement("option");
        option.value = preset.id;
        option.textContent = preset.country ? `${preset.nama} \u2014 ${preset.country}` : preset.nama;
        group.append(option);
      }
      presetSelect.append(group);
    }
    const manual = document.createElement("option");
    manual.value = "manual";
    manual.textContent = "Lokasi manual \u2014 isi lat/long sendiri";
    presetSelect.append(manual);
  }
  function populateMethods() {
    for (const method of METHODS) {
      const option = document.createElement("option");
      option.value = method.id;
      option.textContent = method.label;
      methodSelect.append(option);
    }
    methodSelect.value = DEFAULT_METHOD;
  }
  function populateAdjustments() {
    const container = byId2("adjustments");
    for (const key of prayerKeys) {
      const label = document.createElement("label");
      label.className = "field";
      const text = document.createElement("span");
      text.textContent = `${PRAYER_LABELS[key]} (minit)`;
      const input = document.createElement("input");
      input.type = "number";
      input.step = "1";
      input.value = "0";
      input.dataset.adjustment = key;
      input.setAttribute("aria-label", `Pelarasan ${PRAYER_LABELS[key]} dalam minit`);
      label.append(text, input);
      container.append(label);
    }
  }
  function setLocationFields(location) {
    var _a;
    const hasPreset = location.presetId !== "manual" && PRESETS.some((preset) => preset.id === location.presetId);
    presetSelect.value = hasPreset ? location.presetId : "manual";
    byId2("location-name").value = location.nama;
    byId2("latitude").value = String(location.lat);
    byId2("longitude").value = String(location.lon);
    byId2("elevation").value = String((_a = location.elev) != null ? _a : "");
    timezoneInput.value = location.timeZone;
    timezoneUserEdited = false;
  }
  function setSaveStatus(message, kind = "") {
    saveLocationStatus.textContent = message;
    saveLocationStatus.className = `status${kind ? ` ${kind}` : ""}`;
  }
  function populateSavedLocations(selectedId = "") {
    const locations = loadSavedLocations();
    savedLocationSelect.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = locations.length ? "Pilih lokasi tersimpan\u2026" : "Belum ada lokasi tersimpan";
    savedLocationSelect.append(placeholder);
    for (const location of locations) {
      const option = document.createElement("option");
      option.value = location.id;
      option.textContent = `${location.nama} \u2014 ${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`;
      savedLocationSelect.append(option);
    }
    savedLocationSelect.value = selectedId;
    deleteSavedButton.disabled = !locations.some((location) => location.id === selectedId);
  }
  function selectedSavedLocation() {
    return loadSavedLocations().find((location) => location.id === savedLocationSelect.value);
  }
  function saveCurrentLocation() {
    const nama = byId2("location-name").value.trim();
    if (!nama) {
      setSaveStatus("Berikan nama lokasi sendiri sebelum menyimpan.", "error");
      byId2("location-name").focus();
      return;
    }
    try {
      const location = saveSavedLocation({
        nama,
        lat: byId2("latitude").value,
        lon: byId2("longitude").value,
        elev: byId2("elevation").value,
        timeZone: timezoneInput.value.trim() || void 0
      });
      presetSelect.value = "manual";
      setLocationFields(location);
      dateInput.value = todayStringInZone(location.timeZone);
      populateSavedLocations(location.id);
      const result = calculate();
      if (!result) {
        setSaveStatus("Lokasi disimpan, tetapi kiraan tidak berjaya. Semak tetapan dan cuba semula.", "error");
        return;
      }
      setSaveStatus(`Lokasi \u201C${location.nama}\u201D disimpan pada peranti ini. Ia boleh dipilih semula dari dropdown lokasi tersimpan.`, "success");
    } catch (error) {
      setSaveStatus(error instanceof Error ? error.message : "Lokasi tidak dapat disimpan.", "error");
    }
  }
  function loadSelectedSavedLocation() {
    const location = selectedSavedLocation();
    deleteSavedButton.disabled = !savedLocationSelect.value;
    if (!location) {
      setSaveStatus("Pilih lokasi tersimpan yang sah.", "error");
      return;
    }
    presetSelect.value = "manual";
    setLocationFields(location);
    dateInput.value = todayStringInZone(location.timeZone);
    const result = calculate();
    if (!result) {
      setSaveStatus("Lokasi dimuatkan, tetapi kiraan tidak berjaya. Semak tetapan.", "error");
      return;
    }
    setSaveStatus(`Lokasi \u201C${location.nama}\u201D dimuatkan dan digunakan untuk kiraan.`, "success");
  }
  function removeSelectedSavedLocation() {
    const location = selectedSavedLocation();
    if (!location) {
      setSaveStatus("Pilih lokasi tersimpan yang ingin dipadam.", "error");
      return;
    }
    try {
      deleteSavedLocation(location.id);
      populateSavedLocations();
      setSaveStatus(`Lokasi \u201C${location.nama}\u201D dipadam daripada senarai tersimpan.`, "success");
    } catch (error) {
      setSaveStatus(error instanceof Error ? error.message : "Lokasi tidak dapat dipadam.", "error");
    }
  }
  function updateCustomFields() {
    byId2("custom-fields").hidden = methodSelect.value !== "custom";
  }
  function readLocation() {
    const requestedZone = timezoneInput.value.trim();
    if (requestedZone && !validTimeZone(requestedZone)) {
      throw new Error("Timezone IANA tidak sah. Semak semula, contoh: Asia/Kuala_Lumpur.");
    }
    return normalizeLocation({
      presetId: presetSelect.value === "manual" ? void 0 : presetSelect.value,
      nama: byId2("location-name").value.trim(),
      lat: byId2("latitude").value,
      lon: byId2("longitude").value,
      elev: byId2("elevation").value,
      timeZone: requestedZone || void 0
    });
  }
  function readOptions() {
    const methodId = methodSelect.value;
    const customMethod = methodId === "custom";
    const adjustments = Object.fromEntries(
      prayerKeys.map((key) => [key, document.querySelector(`[data-adjustment="${key}"]`).value])
    );
    return {
      location: readLocation(),
      date: dateInput.value,
      methodId,
      fajrAngle: customMethod ? byId2("fajr-angle").value : void 0,
      ishaAngle: customMethod ? byId2("isha-angle").value : void 0,
      ishaInterval: customMethod ? byId2("isha-interval").value : void 0,
      madhab: byId2("madhab").value,
      highLatitudeRule: byId2("high-latitude-rule").value,
      polarCircleResolution: byId2("polar-resolution").value,
      rounding: byId2("rounding").value === "method" ? void 0 : byId2("rounding").value,
      adjustments
    };
  }
  function makeTextElement(tag, className, text) {
    const element2 = document.createElement(tag);
    if (className) element2.className = className;
    element2.textContent = text;
    return element2;
  }
  function renderResult(result) {
    const location = result.location;
    byId2("summary").textContent = `${location.nama} \xB7 ${location.lat.toFixed(6)}, ${location.lon.toFixed(6)} \xB7 ${location.timeZone} \xB7 ${result.date} \xB7 ${result.method.label}`;
    byId2("engine-badge").textContent = result.engine;
    byId2("qibla").textContent = `${result.qibla.toFixed(1)}\xB0 dari utara`;
    const grid = byId2("prayer-grid");
    grid.replaceChildren();
    for (const item of result.times) {
      const card = document.createElement("article");
      card.className = "prayer-card";
      card.dataset.prayer = item.key;
      card.append(
        makeTextElement("span", "prayer-name", item.label),
        makeTextElement("strong", "prayer-time", item.time),
        makeTextElement("span", "prayer-date", item.instant ? item.localDate : "Tiada waktu \u2014 semak rule")
      );
      grid.append(card);
    }
    const details = {
      engine: result.engine,
      date: result.date,
      location,
      method: result.method,
      qiblaDegreesFromNorth: result.qibla,
      times: result.times.map((item) => ({
        key: item.key,
        label: item.label,
        time: item.time,
        localDate: item.localDate,
        iso: item.iso
      })),
      disclaimer: result.disclaimer
    };
    byId2("details-content").textContent = JSON.stringify(details, null, 2);
    const available = result.times.filter((item) => item.instant).length;
    setStatus(
      available === result.times.length ? "Dikira sepenuhnya pada peranti. Semak jadual rasmi/masjid tempatan." : `Dikira pada peranti, tetapi ${result.times.length - available} waktu tidak tersedia. Semak latitude/rule.`,
      available === result.times.length ? "success" : "error"
    );
  }
  function calculate() {
    try {
      const result = calculatePrayerTimes(readOptions());
      currentLocation = saveLocation(result.location);
      renderResult(result);
      starsPanel == null ? void 0 : starsPanel.refreshContext();
      return result;
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Kiraan gagal. Semak input.", "error");
      return null;
    }
  }
  function lookupTimezone(force = false) {
    try {
      const lat = Number(byId2("latitude").value);
      const lon = Number(byId2("longitude").value);
      const estimated = timezoneForCoordinates(lat, lon, timezoneInput.value || "UTC");
      const shouldReplace = force || !timezoneUserEdited || !timezoneInput.value.trim();
      if (shouldReplace) {
        timezoneInput.value = estimated;
        timezoneUserEdited = false;
      }
      const message = shouldReplace ? `Timezone anggaran berdasarkan preset terdekat: ${timezoneInput.value}. Semak timezone IANA sebelum kiraan. Tiada GPS, peta atau network digunakan.` : `Timezone pengguna dikekalkan: ${timezoneInput.value}. Tiada GPS, peta atau network digunakan.`;
      setStatus(message, "success");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Timezone tidak dapat ditentukan.", "error");
    }
  }
  function resetForm() {
    currentLocation = normalizeLocation(DEFAULT_LOCATION);
    setLocationFields(currentLocation);
    dateInput.value = todayStringInZone(currentLocation.timeZone);
    methodSelect.value = DEFAULT_METHOD;
    byId2("fajr-angle").value = "18";
    byId2("isha-angle").value = "17";
    byId2("isha-interval").value = "0";
    byId2("madhab").value = "shafi";
    byId2("high-latitude-rule").value = "middleofthenight";
    byId2("polar-resolution").value = "Unresolved";
    byId2("rounding").value = "method";
    for (const input of document.querySelectorAll("[data-adjustment]")) input.value = "0";
    updateCustomFields();
    calculate();
  }
  populatePresets();
  populateSavedLocations();
  populateMethods();
  populateAdjustments();
  setLocationFields(currentLocation);
  dateInput.value = todayStringInZone(currentLocation.timeZone);
  updateCustomFields();
  presetSelect.addEventListener("change", () => {
    if (presetSelect.value === "manual") {
      byId2("location-name").value = "Lokasi manual";
      setStatus("Isi latitud dan longitud manual. Tiada peta atau GPS diperlukan.", "");
      return;
    }
    const location = presetLocation(presetSelect.value);
    currentLocation = location;
    setLocationFields(location);
    dateInput.value = todayStringInZone(location.timeZone);
    setStatus("Bandar dipilih. Koordinat dan timezone diisi daripada data tempatan.", "success");
  });
  methodSelect.addEventListener("change", updateCustomFields);
  byId2("lookup-timezone").addEventListener("click", () => lookupTimezone(true));
  byId2("save-location").addEventListener("click", saveCurrentLocation);
  savedLocationSelect.addEventListener("change", loadSelectedSavedLocation);
  deleteSavedButton.addEventListener("click", removeSelectedSavedLocation);
  for (const id of ["location-name", "latitude", "longitude", "elevation", "timezone"]) {
    byId2(id).addEventListener("input", () => {
      if (id === "timezone") timezoneUserEdited = true;
      if (presetSelect.value !== "manual") presetSelect.value = "manual";
    });
  }
  for (const id of ["latitude", "longitude"]) {
    byId2(id).addEventListener("change", () => {
      setTimeout(() => {
        if (presetSelect.value === "manual" && document.activeElement !== timezoneInput) {
          lookupTimezone(false);
        }
      }, 0);
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });
  byId2("reset").addEventListener("click", resetForm);
  starsPanel = initStarsPanel({
    getLocation: readLocation,
    getDefaultDate: () => dateInput.value
  });
  initZodiacZoom();
  calculate();
  if (window.location.protocol.startsWith("http") && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("Service worker tidak didaftarkan:", error);
      });
    });
  }
})();
/**
    @preserve

    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*/
/**
 * @fileoverview Astronomy calculation library for browser scripting and Node.js.
 * @author Don Cross <cosinekitty@gmail.com>
 * @license MIT
 */
