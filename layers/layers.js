ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([87.286778, 22.297438, 87.329358, 22.330052]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KGP_BUILDINGS_1 = new ol.format.GeoJSON();
var features_KGP_BUILDINGS_1 = format_KGP_BUILDINGS_1.readFeatures(json_KGP_BUILDINGS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KGP_BUILDINGS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KGP_BUILDINGS_1.addFeatures(features_KGP_BUILDINGS_1);
var lyr_KGP_BUILDINGS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KGP_BUILDINGS_1, 
                style: style_KGP_BUILDINGS_1,
                popuplayertitle: 'KGP_BUILDINGS',
                interactive: true,
                title: '<img src="styles/legend/KGP_BUILDINGS_1.png" /> KGP_BUILDINGS'
            });

lyr_OSMStandard_0.setVisible(true);lyr_KGP_BUILDINGS_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_KGP_BUILDINGS_1];
lyr_KGP_BUILDINGS_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_KGP_BUILDINGS_1.set('fieldImages', {'id': '', 'Name': '', });
lyr_KGP_BUILDINGS_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_KGP_BUILDINGS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});