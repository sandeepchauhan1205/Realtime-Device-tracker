
const socket = io();


if(navigator.geolocation) {
    navigator.geolocation.watchPosition((pos) => {
        const { latitude, longitude} = pos.coords;

        socket.emit("send-location", { latitude, longitude });
    }, (error) => {
        console.log("err", error);
    }, {
        enableHighAccuracy: true, // check high accuracy
        timeout: 1000,  // update location after 5s
        maximumAge: 0 // for chache
    })
}

const map = L.map("map").setView([0,0], 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "Sandeep Chauhan"
}).addTo(map);

const markers = {};

socket.on("recieve-location", (data) => {
    const { id, latitude, longitude } = data;

    console.log(data);

    map.setView([latitude, longitude], 16);

    if(markers[id])
    {
        markers[id].setLatLng([latitude, longitude]);
    }
    else {
        markers[id] = L.marker([latitude, longitude]).addTo(map);
    }

    console.log(markers);
});


socket.on("user-disconnected", (id) => {
    if(markers[id])
    {
        map.removeLayer(markers[id]);
        delete markers[id];
    }
});