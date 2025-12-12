import React, { useEffect, useRef, useState } from "react";

export default function MapComponent() {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [lat, setLat] = useState(22.7196);
  const [lng, setLng] = useState(75.8577);
  const [address, setAddress] = useState("");

  // Load Google Maps Script
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://maps.googleapis.com/maps/api/js?key=AIzaSyBL-NPdBE4Mmcr7l5qaA5GwEs2w-yQcjEM&libraries=places";
    script.async = true;
    script.defer = true;
    script.onload = initMap;

    document.body.appendChild(script);
  }, []);

  function initMap() {
    const googleMap = new window.google.maps.Map(mapRef.current, {
      center: { lat, lng },
      zoom: 12,
    });

    const marker = new window.google.maps.Marker({
      position: { lat, lng },
      map: googleMap,
      draggable: true,
    });

    markerRef.current = marker;

    marker.addListener("dragend", (e) => {
      setLat(e.latLng.lat());
      setLng(e.latLng.lng());
    });
  }

  // ⭐ Update Map + Marker when Lat/Lng changes
  useEffect(() => {
    if (window.google && markerRef.current) {
      const newPos = { lat, lng };
      markerRef.current.setPosition(newPos);
      markerRef.current.getMap().setCenter(newPos);
    }
  }, [lat, lng]);

  const getAddress = () => {
    const geocoder = new window.google.maps.Geocoder();
    const latlng = { lat, lng };

    geocoder.geocode({ location: latlng }, (results, status) => {
      if (status === "OK" && results[0]) {
        setAddress(results[0].formatted_address);
      } else {
        setAddress("No address found");
      }
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Select Location</h2>

      <div
        ref={mapRef}
        style={{ height: "350px", width: "100%", borderRadius: "10px" }}
      />

      <div className="mt-4">
        <button
          onClick={getAddress}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Get Address
        </button>

        <p className="mt-2"><b>Latitude:</b> {lat}</p>
        <p><b>Longitude:</b> {lng}</p>
        <p><b>Address:</b> {address}</p>
      </div>
    </div>
  );
}
