// Allen Coral Atlas analysis
// Identify the best research station for shore-based coral sampling

// Global variables
var distance = 800 // metres we are allowed to snorkel from the station

// Research station locations
var Heron = ee.Feature(ee.Geometry.Point([151.91400746, -23.44100605]), {Station: 'Heron Island'})

var Hamilton = ee.Feature(ee.Geometry.Point([148.95757924, -20.34639327]), {Station: 'Hamilton Island'})

var Lizard = ee.Feature(ee.Geometry.Point([145.44647541, -14.66767257]), {Station: 'Lizard Island'})

var Daydream = ee.Feature(ee.Geometry.Point([148.81555647, -20.25161732]), {Station: 'Daydream Island'})

var Orpheus = ee.Feature(ee.Geometry.Point([146.49992691, -18.63411616]), {Station: 'Orpheus Island'})

var Motupore = ee.Feature(ee.Geometry.Point([147.28453336533096, -9.522091395726322]), {Station: 'Motupore Island'})

var Gump = ee.Feature(ee.Geometry.Point([-149.82601072883605, -17.49083115906054]), {Station: 'Gump Research Station'})

var Palau = ee.Feature(ee.Geometry.Point([134.46592568088147, 7.338682096439068]), {Station: 'Palau International Coral Reef Center'})

var Criobe = ee.Feature(ee.Geometry.Point([-149.8509765506203, -17.517874656243002]), {Station: 'CRIOBE Research Station'})

var Fiji = ee.Feature(ee.Geometry.Point([178.45422, -18.150805]), {Station: 'USP Marine Studies'})

// Create feature collection
var stations = ee.FeatureCollection([
  Heron, Hamilton, Lizard, Daydream, Orpheus,
  Motupore, Gump, Palau, Criobe, Fiji
])

Map.addLayer(stations, {color: 'red'}, 'Research stations')

print('Number of stations', stations.size())

// Vector operations
// Test buffer on one station
var buffered = ee.Feature(stations.first()).buffer(distance)

// Write a function that applies a buffer
var bufferer = function(feature) {
  var buffered = feature.buffer(distance)
  return buffered;
}

// Apply buffer to all stations
var bufferedStations = stations.map(bufferer)

// Check results
print('Buffered stations', bufferedStations)

Map.addLayer(bufferedStations, {color: 'yellow'}, '800 m buffers')

// ACA operations

// Import Allen Coral Atlas
var aca = ee.Image('ACA/reef_habitat/v2_0')

// Select benthic band
var benthic = aca.select('benthic')

// Build a binary image of coral/algae
var coral = benthic.eq(15)

// Mask all 0 values
var coral_mask = coral.selfMask()

// Visualise coral/algae
Map.addLayer(coral_mask, {palette: ['orange']}, 'Coral/Algae')

// Compute area of coral within buffer
var coral_area = coral.multiply(ee.Image.pixelArea())

// Calculate total coral area per station
var coral_results = coral_area.reduceRegions({
  reducer: ee.Reducer.sum(),
  collection: bufferedStations,
  scale: 5
})

print('Coral area results', coral_results)
// Exports / results
// Sort stations by coral area (highest to lowest)
var ranked_stations = coral_results.sort('sum', false)

print('Ranked research stations', ranked_stations)

// Export results as CSV
Export.table.toDrive({
  collection: ranked_stations,
  description: 'ACA_Research_Station_Ranking',
  fileFormat: 'CSV',
  selectors: ['Station', 'sum']
})

Map.setOptions('SATELLITE')
Map.setCenter(151.914, -23.441, 17)
