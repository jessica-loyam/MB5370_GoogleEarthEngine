// Population
var population = ee.ImageCollection("CIESIN/GPWv411/GPW_Population_Count")
// print (population);

// Import two images for start and end
var population_2000 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2000_30_sec')
var population_2015 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2015_30_sec')
// print (population_2000);

// Visualizing data
var population_vis = {'max':1000.0, 'palette': ['ffffe7', '86a192', '509791', '307296', '2c4484', '000066'], 'min': 0.0};

Map.addLayer(population_2000, population_vis, 'population_count_2000', false);
Map.addLayer(population_2015, population_vis, 'population_count_2015', false);

// Nightlights
var nl = ee.ImageCollection("NOAA/DMSP-OLS/NIGHTTIME_LIGHTS")
// print (nl);

// Get two images for start and end
var nl_2000 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000').select(['avg_vis'], ['nightlight'])
var nl_2013 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013').select(['avg_vis'], ['nightlight'])
// print ('nightlight 2000 processed', nl_2000)

var nighttimeLightsVis = {'max':60, 'palette': ['White', 'Orange'], 'min': 0.0};

Map.addLayer(nl_2000, nighttimeLightsVis, 'Nighttime Lights 2000', false);
Map.addLayer(nl_2013, nighttimeLightsVis, 'Nighttime Lights 2013', false);

// Ecoregions
// NOTE: Remember to substitute ecoregions for the worldgrid_xdeg data!
// var ecoregions = ee.FeatureCollection("RESOLVE/ECOREGIONS/2017")

// Here it is for the 5 degree grid option:
var grid = ee.FeatureCollection('users/murrnick/mb5370/worldgrid_5deg');
Map.addLayer(grid, {color:'Black'}, '5 Degree Grid', false)

// Import a coastline
var coast = ee.FeatureCollection('projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1');
Map.addLayer(coast, {color:'white'}, 'coast', false)

// Filter grids that intersect the coastline
var coastGrids = grid.filter(ee.Filter.bounds(coast));
Map.addLayer(coastGrids, {color: 'blue'}, 'Coast_grids', false)

// Global change population in the coast
var pop_change = population_2015
  .subtract(population_2000)
  .clipToCollection(coastGrids)

Map.addLayer(pop_change, {
  palette: ['red', 'black', 'lime'],
  min: -500,
  max: 500
}, 'pop_change', true, 0.9)

// Global change nightlight in the coast
var nl_change = nl_2013
  .subtract(nl_2000)
  .clipToCollection(coastGrids)

Map.addLayer(nl_change, {
  palette: ['red', 'black', 'lime'],
  min: -50,
  max: 50
}, 'nl_change', true, 0.9)

// Average change in population per coastal grid
var pop_changePerEcoregion = pop_change.reduceRegions({
  collection: coastGrids,
  reducer: ee.Reducer.mean(),
  scale: 1000,
});

print('Population change', pop_changePerEcoregion.first())

// Average change in nightlights per coastal grid
var nl_changePerEcoregion = nl_change.reduceRegions({
  collection: coastGrids,
  reducer: ee.Reducer.mean(),
  scale: 1000,
});

print('Nightlight change', nl_changePerEcoregion.first())

// Export population change results to asset
Export.table.toAsset({
  collection: pop_changePerEcoregion,
  description: 'export_pop_toAsset',
  assetId: 'pop_changePerEcoregion'
});

// Export nightlight change results to asset
Export.table.toAsset({
  collection: nl_changePerEcoregion,
  description: 'export_nl_toAsset',
  assetId: 'nl_changePerEcoregion'
});
