export async function geocodeAddress(address) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(address)}`,
  );

  if (!response.ok) {
    throw new Error("Could not fetch coordinates.");
  }

  const data = await response.json();

  if (!data.length) {
    throw new Error("Address not found.");
  }

  return {
    lat: parseFloat(data[0].lat),
    lng: parseFloat(data[0].lon)
  };
}