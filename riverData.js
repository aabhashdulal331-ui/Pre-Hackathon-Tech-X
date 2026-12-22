// Person 2 owns this file. Keep every unverified reading marked demo: true.
// Replace a demo value only after confirming the station, unit, threshold and timestamp from an official source.
export const PLACES = {
  Kathmandu: { lat: 27.7172, lon: 85.3240, district: 'Kathmandu' },
  Pokhara: { lat: 28.2096, lon: 83.9856, district: 'Kaski' },
  Biratnagar: { lat: 26.4525, lon: 87.2718, district: 'Morang' },
  Nepalgunj: { lat: 28.0500, lon: 81.6167, district: 'Banke' },
  Chitwan: { lat: 27.5291, lon: 84.3542, district: 'Chitwan' },
  Dhangadhi: { lat: 28.6950, lon: 80.5930, district: 'Kailali' }
};

export const RIVERS = [
  { river: 'Koshi', station: 'Chatara', district: 'Sunsari', lat: 26.82, lon: 87.16, level: 2.8, warning: 5.6, danger: 6.0, trend: 'Rising', demo: true },
  { river: 'Narayani', station: 'Devghat', district: 'Chitwan', lat: 27.72, lon: 84.42, level: 3.1, warning: 5.0, danger: 6.0, trend: 'Steady', demo: true },
  { river: 'Bagmati', station: 'Kusum', district: 'Lalitpur', lat: 27.53, lon: 85.36, level: 1.9, warning: 2.8, danger: 3.2, trend: 'Rising', demo: true },
  { river: 'Karnali', station: 'Chisapani', district: 'Kailali', lat: 28.64, lon: 81.27, level: 3.4, warning: 8.0, danger: 10.0, trend: 'Falling', demo: true },
  { river: 'Rapti', station: 'Kusum', district: 'Banke', lat: 28.08, lon: 81.63, level: 2.2, warning: 4.0, danger: 5.0, trend: 'Steady', demo: true }
];
