import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import { useNavigate } from 'react-router-dom';
import 'mapbox-gl/dist/mapbox-gl.css';
import landmarksData from '../data/landmarks.json';
import '../App.css';



mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
const Map = () => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const navigate = useNavigate();



useEffect(() => {
  if (mapRef.current) return;
      mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/standard',
      center: [20.8520, 39.6636],
      zoom: 13.5,
      minZoom: 13, 
      maxZoom: 18,
      trackResize: true
});

  landmarksData.forEach((landmark) => {
    const el = document.createElement('div');
    el.className = 'custom-marker';
    el.style.backgroundImage = `url(${landmark.image_new})`;
    el.style.width = '40px';
    el.style.height = '40px';
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    el.style.borderRadius = '50%';
    el.style.border = '3px solid white';
    el.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
    el.style.cursor = 'pointer';

    const popup = new mapboxgl.Popup({
      offset: 25,         
      closeButton: false,  
      className: 'custom-popup' 
      }).setHTML(`
      <div style="text-align:center;">
        <strong style="display:block; font-size:14px; margin-bottom:5px;">${landmark.name}</strong>
      </div>
    `);
  
    const marker = new mapboxgl.Marker(el)
      .setLngLat([landmark.lng, landmark.lat])
      .setPopup(popup)
      .addTo(mapRef.current);
    el.addEventListener('mouseenter', () => marker.togglePopup());
    el.addEventListener('mouseleave', () => marker.togglePopup());

    el.addEventListener('click', () => {
    navigate(`/landmark/${landmark.id}`);
});

new mapboxgl.Marker(el)
.setLngLat([landmark.lng, landmark.lat])
.addTo(mapRef.current);
});



return () => {
  if (mapRef.current) {
    mapRef.current.remove();
    mapRef.current = null;
  }
};
},[]);



return (
    <div
    ref={mapContainerRef}
      style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      overflow: 'hidden'
    }}
/>);};

export default Map;