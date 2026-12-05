// Deep-sea ecosystem mapping 
Map.setOptions('SATELLITE')

// Import ETOPO1 bathymetry
var bathymetry = ee.Image('NOAA/NGDC/ETOPO1').select('bedrock')

Map.addLayer(bathymetry, {min: -11000, max: 0, palette: ['darkblue', 'blue', 'cyan', 'white']}, 'Bathymetry')

Map.setCenter(0, 0, 2)

// Calculate seabed slope
var slope = ee.Terrain.slope(bathymetry)

Map.addLayer(slope, {
  min: 0,
  max: 15,
  palette: ['black', 'white']
}, 'Seabed slope', false)

// Hadal trenches and troughs
var hadal = bathymetry.lt(-6000).selfMask()

// Abyssal plains
var abyssal = bathymetry.gte(-6000).and(bathymetry.lt(-3000)).selfMask()

// Continental and island slopes
var continental = bathymetry.gte(-3000).and(bathymetry.lte(-250)).selfMask()

// Submarine canyons
var canyons = bathymetry.lt(-200).and(slope.gt(6)).selfMask()

// Visualise ecosystems
Map.addLayer(hadal, {palette: ['#762A83']}, 'Hadal trenches and troughs')

Map.addLayer(abyssal, {palette: ['#2166AC']}, 'Abyssal plains')

Map.addLayer(continental, {palette: ['#67C5B5']}, 'Continental and island slopes')

Map.addLayer(canyons, {palette: ['#F4A261']}, 'Submarine canyons')

// Display hydrothermal vents 
// Import hydrothermal vent locations
var vents = ee.FeatureCollection('projects/citric-inkwell-514323-r7/assets/Hydrothermal_Vents')

// Visualise hydrothermal vents
Map.addLayer(vents.style({
  color: 'red',
  pointSize: 4,
  width: 1
}), {}, 'Hydrothermal vents')

print('Hydrothermal vent records', vents.size())   

// Create legend
var legend = ui.Panel({
  style: {position: 'bottom-left', padding: '8px 15px'}
})

// Legend title
var legendTitle = ui.Label({
  value: 'Global Deep-Sea Ecosystems',
  style: {fontWeight: 'bold', fontSize: '16px'}
})

legend.add(legendTitle)

// Function to create legend rows
var makeRow = function(color, name) {
  var colorBox = ui.Label({
    style: {
      backgroundColor: color,
      padding: '8px',
      margin: '0 0 4px 0'
    }
  })

  var description = ui.Label({
    value: name,
    style: {margin: '0 0 4px 6px'}
  })

  return ui.Panel({
    widgets: [colorBox, description],
    layout: ui.Panel.Layout.Flow('horizontal')
  })
}

// Add ecosystem categories
legend.add(makeRow('#762A83', 'Hadal trenches and troughs'))
legend.add(makeRow('#2166AC', 'Abyssal plains'))
legend.add(makeRow('#67C5B5', 'Continental and island slopes'))
legend.add(makeRow('#F4A261', 'Submarine canyons'))
legend.add(makeRow('red', 'Hydrothermal vents'))

// Add data sources
legend.add(ui.Label({
  value: 'Sources: NOAA ETOPO1; InterRidge (2020)',
  style: {fontSize: '10px', color: 'gray'}
}))

// Add legend to map
Map.add(legend)
