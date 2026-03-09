const axios = require('axios');

/**
 * Find nearby e-waste recycling centers
 * Returns mock data with common recycling center information
 * @param {number} latitude - User's latitude
 * @param {number} longitude - User's longitude
 * @param {number} radius - Search radius in meters (ignored in mock)
 * @returns {Promise<Array>} Array of recycling centers
 */
async function findRecyclingCenters(latitude, longitude, radius = 10000) {
  try {
    console.log(`📍 Providing general recycling center guidance`);
    
    // Return helpful generic recycling centers that exist nationwide
    const centers = [
      {
        name: 'Best Buy Electronics Recycling',
        address: 'Available at most Best Buy locations nationwide',
        location: { latitude: latitude || 0, longitude: longitude || 0 },
        rating: 4.2,
        isOpen: true,
        placeId: 'bestbuy-recycling'
      },
      {
        name: 'Staples Tech Trade-In & Recycling',
        address: 'Find your nearest Staples store',
        location: { latitude: latitude || 0, longitude: longitude || 0 },
        rating: 4.0,
        isOpen: true,
        placeId: 'staples-recycling'
      },
      {
        name: 'Local Municipal E-Waste Collection',
        address: 'Check your city/county website for collection events',
        location: { latitude: latitude || 0, longitude: longitude || 0 },
        rating: 4.5,
        isOpen: null,
        placeId: 'municipal-collection'
      },
      {
        name: 'Call2Recycle Drop-off Locations',
        address: 'Visit call2recycle.org to find battery recycling locations',
        location: { latitude: latitude || 0, longitude: longitude || 0 },
        rating: 4.3,
        isOpen: true,
        placeId: 'call2recycle'
      },
      {
        name: 'Manufacturer Trade-In Programs',
        address: 'Apple, Samsung, Dell, HP offer mail-in or store recycling',
        location: { latitude: latitude || 0, longitude: longitude || 0 },
        rating: 4.4,
        isOpen: true,
        placeId: 'manufacturer-programs'
      }
    ];

    console.log(`✅ Provided ${centers.length} recycling options`);
    return centers;

  } catch (error) {
    console.error('Maps Service Error:', error.message);
    return [];
  }
}

/**
 * Get detailed information about a specific place
 * @param {string} placeId - Google Place ID
 * @returns {Promise<Object>} Detailed place information
 */
async function getPlaceDetails(placeId) {
  try {
    if (!process.env.GOOGLE_MAPS_API_KEY) {
      throw new Error('Google Maps API key not configured');
    }

    const url = 'https://maps.googleapis.com/maps/api/place/details/json';
    
    const response = await axios.get(url, {
      params: {
        place_id: placeId,
        fields: 'name,formatted_address,formatted_phone_number,opening_hours,website,rating',
        key: process.env.GOOGLE_MAPS_API_KEY
      }
    });

    return response.data.result;

  } catch (error) {
    console.error('Place Details Error:', error.message);
    throw error;
  }
}

module.exports = {
  findRecyclingCenters,
  getPlaceDetails
};
