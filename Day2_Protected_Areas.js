// Imports
var srtm = ee.Image('CGIAR/SRTM90_V4')
var protected_areas = ee.FeatureCollection('WCMC/WDPA/current/polygons')

// Add data
Map.addLayer(srtm, {
  min: 0,
  max: 2500,
  palette: ['black', 'lime']
}, 'srtm')

Map.addLayer(protected_areas, {color: 'yellow'}, 'Protected areas')

// Set centre and map options
Map.setCenter(174, -39.28, 9)
Map.setOptions('SATELLITE')

// How many protected areas on Earth?
var no_pas = protected_areas.size()
print('Number of PAs:', no_pas)

var first_pa = protected_areas.sort('STATUS_YR', false).first()
print('First PA:', first_pa)

// How many national parks?
var national_parks = protected_areas.filter(
  ee.Filter.eq('IUCN_CAT', 'II')
)

print('National parks size:', national_parks.size())
Map.addLayer(national_parks, {color: 'lime'}, 'National parks')

// Spatial filters
var countries = ee.FeatureCollection('USDOS/LSIB/2017')
print('Countries:', countries)
Map.addLayer(countries, {}, 'Countries', false)

// Filter to New Zealand
var nz = countries.filter(ee.Filter.eq('country_co', 'NZ'))
Map.addLayer(nz, {color: 'white'}, 'NZ')

// Filter protected areas to NZ boundary
var nz_pas = protected_areas.filter(ee.Filter.bounds(nz))

print('No. PAs in NZ:', nz_pas.size())
Map.addLayer(nz_pas, {color: '#a12a88'}, 'NZ PAs')

// National parks in New Zealand
var nz_nps = protected_areas
  .filter(ee.Filter.eq('IUCN_CAT', 'II'))
  .filter(ee.Filter.bounds(nz))

print('No. NPs in NZ:', nz_nps.size())
Map.addLayer(nz_nps, {color: '#4a87f2'}, 'NZ National Parks')

// Find Taranaki National Park
var taranaki = nz_nps.filter(
  ee.Filter.eq('NAME', 'Taranaki National Park')
)

print('Taranaki:', taranaki)
Map.addLayer(taranaki, {color: 'orange'}, 'Mt Taranaki')

// Elevation visualization
Map.addLayer(srtm, {
  palette: ['black', '#ff9407', '#f84001', 'yellow', 'white'],
  min: 0,
  max: 2500
}, 'Elevation')

// Snowline and treeline thresholds
var snow_line = srtm.gt(1800).selfMask()
var tree_line = srtm.gt(1015).selfMask()

Map.addLayer(tree_line, {palette: ['green']}, 'Tree threshold')
Map.addLayer(snow_line, {palette: ['pink']}, 'Snow threshold')

// Calculate slope
var slope = ee.Terrain.slope(srtm)

Map.addLayer(slope, {
  palette: ['black', 'white'],
  min: 0,
  max: 45
}, 'Slope')

// Average elevation
var mean_elev = srtm.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: taranaki.geometry(),
  scale: 90
})

print('Mean elevation:', mean_elev)

// Mean slope
var mean_slope = slope.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: taranaki.geometry(),
  scale: 90
})

print('Mean slope:', mean_slope)

// Minimum and maximum elevation
var max_elev = srtm.reduceRegion({
  reducer: ee.Reducer.minMax(),
  geometry: taranaki.geometry(),
  scale: 90
})

print('Min and max elevation:', max_elev)

// Clip slope to Taranaki
var taranakiSlope = slope.clipToCollection(taranaki)

Map.addLayer(taranakiSlope, {
  palette: ['white', 'darkred', 'black'],
  min: 0,
  max: 45
}, 'Taranaki slope')
