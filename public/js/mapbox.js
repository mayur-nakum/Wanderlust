const map = new mapboxgl.Map({
  accessToken: mapToken,
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v12',
  center: listing.geometry.coordinates,
  zoom: 8
});

const marker = new mapboxgl.Marker({ color: '#972F48' })
  .setLngLat(listing.geometry.coordinates)
  .setPopup(new mapboxgl.Popup({ offset: 25, className: 'map-popup' }).setHTML(
    `<p class="text-body-secondary mb-1 fs-6">
        <i class="fa-solid fa-location text-maroon fs-6"></i>
        ${listing.location}, ${listing.country}
    </p>
    <p class="mb-0">Excact Location will be provide after booking.</p>`).setMaxWidth("500px"))
  .addTo(map);