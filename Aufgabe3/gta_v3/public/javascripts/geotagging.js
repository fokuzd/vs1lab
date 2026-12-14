// File origin: VS1LAB A2

// This script is loaded after location-helper.js and map-manager.js,
// which provide the classes LocationHelper and MapManager.

console.log("The geoTagging script is going to start...");

/**
 * Replaces the map placeholder with a Leaflet map of the given position.
 */
function showMap(latitude, longitude) {
    // GeoTags des aktuellen Suchergebnisses aus dem data-tags-Attribut lesen
    const tags = JSON.parse(document.getElementById("map").dataset.tags || "[]");

    document.getElementById("mapView").remove();      // das <img>
    document.querySelector("#map > span").remove();   // die Beschriftung

    const mapManager = new MapManager();
    mapManager.initMap(latitude, longitude);
    mapManager.updateMarkers(latitude, longitude, tags);
}

/**
 * 'updateLocation'
 * Uses the coordinates from the form fields if the server has filled them in.
 * Otherwise the current location is requested and written into the forms.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
    const latitudeInput = document.getElementById("latitude");
    const longitudeInput = document.getElementById("longitude");

    if (latitudeInput.value && longitudeInput.value) {
        showMap(latitudeInput.value, longitudeInput.value);
        return;
    }
    LocationHelper.findLocation((helper) => {
        latitudeInput.value = helper.latitude;
        longitudeInput.value = helper.longitude;
        document.querySelector('#discoveryFilterForm input[name="hidden_latitude"]').value = helper.latitude;
        document.querySelector('#discoveryFilterForm input[name="hidden_longitude"]').value = helper.longitude;

        showMap(helper.latitude, helper.longitude);
    });
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});