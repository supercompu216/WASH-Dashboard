var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_STPSabzalRoad_1 = new ol.format.GeoJSON();
var features_STPSabzalRoad_1 = format_STPSabzalRoad_1.readFeatures(json_STPSabzalRoad_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_STPSabzalRoad_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_STPSabzalRoad_1.addFeatures(features_STPSabzalRoad_1);
var lyr_STPSabzalRoad_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_STPSabzalRoad_1, 
                style: style_STPSabzalRoad_1,
                popuplayertitle: 'STP Sabzal Road',
                interactive: true,
                title: '<img src="styles/legend/STPSabzalRoad_1.png" /> STP Sabzal Road'
            });
var format_STPUOBWorkinProgress_2 = new ol.format.GeoJSON();
var features_STPUOBWorkinProgress_2 = format_STPUOBWorkinProgress_2.readFeatures(json_STPUOBWorkinProgress_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_STPUOBWorkinProgress_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_STPUOBWorkinProgress_2.addFeatures(features_STPUOBWorkinProgress_2);
var lyr_STPUOBWorkinProgress_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_STPUOBWorkinProgress_2, 
                style: style_STPUOBWorkinProgress_2,
                popuplayertitle: 'STP UOB Work in Progress',
                interactive: true,
                title: '<img src="styles/legend/STPUOBWorkinProgress_2.png" /> STP UOB Work in Progress'
            });
var format_Nalas_3 = new ol.format.GeoJSON();
var features_Nalas_3 = format_Nalas_3.readFeatures(json_Nalas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nalas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nalas_3.addFeatures(features_Nalas_3);
var lyr_Nalas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nalas_3, 
                style: style_Nalas_3,
                popuplayertitle: 'Nalas',
                interactive: true,
                title: '<img src="styles/legend/Nalas_3.png" /> Nalas'
            });
var format_Nala_Lines_4 = new ol.format.GeoJSON();
var features_Nala_Lines_4 = format_Nala_Lines_4.readFeatures(json_Nala_Lines_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nala_Lines_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nala_Lines_4.addFeatures(features_Nala_Lines_4);
var lyr_Nala_Lines_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nala_Lines_4, 
                style: style_Nala_Lines_4,
                popuplayertitle: 'Nala_Lines',
                interactive: true,
                title: '<img src="styles/legend/Nala_Lines_4.png" /> Nala_Lines'
            });
var format_Ayoub_Stadium_Water_Supply_Interconnection_5 = new ol.format.GeoJSON();
var features_Ayoub_Stadium_Water_Supply_Interconnection_5 = format_Ayoub_Stadium_Water_Supply_Interconnection_5.readFeatures(json_Ayoub_Stadium_Water_Supply_Interconnection_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ayoub_Stadium_Water_Supply_Interconnection_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ayoub_Stadium_Water_Supply_Interconnection_5.addFeatures(features_Ayoub_Stadium_Water_Supply_Interconnection_5);
var lyr_Ayoub_Stadium_Water_Supply_Interconnection_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ayoub_Stadium_Water_Supply_Interconnection_5, 
                style: style_Ayoub_Stadium_Water_Supply_Interconnection_5,
                popuplayertitle: 'Ayoub_Stadium_Water_Supply_Interconnection',
                interactive: true,
                title: '<img src="styles/legend/Ayoub_Stadium_Water_Supply_Interconnection_5.png" /> Ayoub_Stadium_Water_Supply_Interconnection'
            });
var format_Ayoub_Stadium_Water_Supply_Network_6 = new ol.format.GeoJSON();
var features_Ayoub_Stadium_Water_Supply_Network_6 = format_Ayoub_Stadium_Water_Supply_Network_6.readFeatures(json_Ayoub_Stadium_Water_Supply_Network_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ayoub_Stadium_Water_Supply_Network_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ayoub_Stadium_Water_Supply_Network_6.addFeatures(features_Ayoub_Stadium_Water_Supply_Network_6);
var lyr_Ayoub_Stadium_Water_Supply_Network_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ayoub_Stadium_Water_Supply_Network_6, 
                style: style_Ayoub_Stadium_Water_Supply_Network_6,
                popuplayertitle: 'Ayoub_Stadium_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Ayoub_Stadium_Water_Supply_Network_6.png" /> Ayoub_Stadium_Water_Supply_Network'
            });
var format_Brewary_Water_Supply_Network_7 = new ol.format.GeoJSON();
var features_Brewary_Water_Supply_Network_7 = format_Brewary_Water_Supply_Network_7.readFeatures(json_Brewary_Water_Supply_Network_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Brewary_Water_Supply_Network_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Brewary_Water_Supply_Network_7.addFeatures(features_Brewary_Water_Supply_Network_7);
var lyr_Brewary_Water_Supply_Network_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Brewary_Water_Supply_Network_7, 
                style: style_Brewary_Water_Supply_Network_7,
                popuplayertitle: 'Brewary_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Brewary_Water_Supply_Network_7.png" /> Brewary_Water_Supply_Network'
            });
var format_Gawalmandi_Water_Supply_Network_8 = new ol.format.GeoJSON();
var features_Gawalmandi_Water_Supply_Network_8 = format_Gawalmandi_Water_Supply_Network_8.readFeatures(json_Gawalmandi_Water_Supply_Network_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gawalmandi_Water_Supply_Network_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gawalmandi_Water_Supply_Network_8.addFeatures(features_Gawalmandi_Water_Supply_Network_8);
var lyr_Gawalmandi_Water_Supply_Network_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gawalmandi_Water_Supply_Network_8, 
                style: style_Gawalmandi_Water_Supply_Network_8,
                popuplayertitle: 'Gawalmandi_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Gawalmandi_Water_Supply_Network_8.png" /> Gawalmandi_Water_Supply_Network'
            });
var format_HazarGanji_Water_Supply_Network_9 = new ol.format.GeoJSON();
var features_HazarGanji_Water_Supply_Network_9 = format_HazarGanji_Water_Supply_Network_9.readFeatures(json_HazarGanji_Water_Supply_Network_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HazarGanji_Water_Supply_Network_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HazarGanji_Water_Supply_Network_9.addFeatures(features_HazarGanji_Water_Supply_Network_9);
var lyr_HazarGanji_Water_Supply_Network_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HazarGanji_Water_Supply_Network_9, 
                style: style_HazarGanji_Water_Supply_Network_9,
                popuplayertitle: 'Hazar Ganji_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/HazarGanji_Water_Supply_Network_9.png" /> Hazar Ganji_Water_Supply_Network'
            });
var format_Mali_BaghWater_Supply_Network_10 = new ol.format.GeoJSON();
var features_Mali_BaghWater_Supply_Network_10 = format_Mali_BaghWater_Supply_Network_10.readFeatures(json_Mali_BaghWater_Supply_Network_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mali_BaghWater_Supply_Network_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mali_BaghWater_Supply_Network_10.addFeatures(features_Mali_BaghWater_Supply_Network_10);
var lyr_Mali_BaghWater_Supply_Network_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mali_BaghWater_Supply_Network_10, 
                style: style_Mali_BaghWater_Supply_Network_10,
                popuplayertitle: 'Mali_BaghWater_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Mali_BaghWater_Supply_Network_10.png" /> Mali_BaghWater_Supply_Network'
            });
var format_Nawan_Killi_Water_Supply_Network_11 = new ol.format.GeoJSON();
var features_Nawan_Killi_Water_Supply_Network_11 = format_Nawan_Killi_Water_Supply_Network_11.readFeatures(json_Nawan_Killi_Water_Supply_Network_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nawan_Killi_Water_Supply_Network_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nawan_Killi_Water_Supply_Network_11.addFeatures(features_Nawan_Killi_Water_Supply_Network_11);
var lyr_Nawan_Killi_Water_Supply_Network_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nawan_Killi_Water_Supply_Network_11, 
                style: style_Nawan_Killi_Water_Supply_Network_11,
                popuplayertitle: 'Nawan_Killi_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Nawan_Killi_Water_Supply_Network_11.png" /> Nawan_Killi_Water_Supply_Network'
            });
var format_Pashtoonabad_Water_Supply_Network_12 = new ol.format.GeoJSON();
var features_Pashtoonabad_Water_Supply_Network_12 = format_Pashtoonabad_Water_Supply_Network_12.readFeatures(json_Pashtoonabad_Water_Supply_Network_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pashtoonabad_Water_Supply_Network_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pashtoonabad_Water_Supply_Network_12.addFeatures(features_Pashtoonabad_Water_Supply_Network_12);
var lyr_Pashtoonabad_Water_Supply_Network_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pashtoonabad_Water_Supply_Network_12, 
                style: style_Pashtoonabad_Water_Supply_Network_12,
                popuplayertitle: 'Pashtoonabad_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Pashtoonabad_Water_Supply_Network_12.png" /> Pashtoonabad_Water_Supply_Network'
            });
var format_Sariab_Water_Supply_Network_13 = new ol.format.GeoJSON();
var features_Sariab_Water_Supply_Network_13 = format_Sariab_Water_Supply_Network_13.readFeatures(json_Sariab_Water_Supply_Network_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sariab_Water_Supply_Network_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sariab_Water_Supply_Network_13.addFeatures(features_Sariab_Water_Supply_Network_13);
var lyr_Sariab_Water_Supply_Network_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sariab_Water_Supply_Network_13, 
                style: style_Sariab_Water_Supply_Network_13,
                popuplayertitle: 'Sariab_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Sariab_Water_Supply_Network_13.png" /> Sariab_Water_Supply_Network'
            });
var format_Satellite_Town_Water_Supply_Network_14 = new ol.format.GeoJSON();
var features_Satellite_Town_Water_Supply_Network_14 = format_Satellite_Town_Water_Supply_Network_14.readFeatures(json_Satellite_Town_Water_Supply_Network_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Satellite_Town_Water_Supply_Network_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Satellite_Town_Water_Supply_Network_14.addFeatures(features_Satellite_Town_Water_Supply_Network_14);
var lyr_Satellite_Town_Water_Supply_Network_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Satellite_Town_Water_Supply_Network_14, 
                style: style_Satellite_Town_Water_Supply_Network_14,
                popuplayertitle: 'Satellite_Town_Water_Supply_Network',
                interactive: true,
                title: '<img src="styles/legend/Satellite_Town_Water_Supply_Network_14.png" /> Satellite_Town_Water_Supply_Network'
            });
var format_Sewerage_Pipe_Lines_15 = new ol.format.GeoJSON();
var features_Sewerage_Pipe_Lines_15 = format_Sewerage_Pipe_Lines_15.readFeatures(json_Sewerage_Pipe_Lines_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sewerage_Pipe_Lines_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sewerage_Pipe_Lines_15.addFeatures(features_Sewerage_Pipe_Lines_15);
var lyr_Sewerage_Pipe_Lines_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sewerage_Pipe_Lines_15, 
                style: style_Sewerage_Pipe_Lines_15,
                popuplayertitle: 'Sewerage_Pipe_Lines',
                interactive: true,
                title: '<img src="styles/legend/Sewerage_Pipe_Lines_15.png" /> Sewerage_Pipe_Lines'
            });
var format_GroundReservires_16 = new ol.format.GeoJSON();
var features_GroundReservires_16 = format_GroundReservires_16.readFeatures(json_GroundReservires_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GroundReservires_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GroundReservires_16.addFeatures(features_GroundReservires_16);
var lyr_GroundReservires_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GroundReservires_16, 
                style: style_GroundReservires_16,
                popuplayertitle: 'Ground Reservires',
                interactive: true,
                title: '<img src="styles/legend/GroundReservires_16.png" /> Ground Reservires'
            });
var format_Overhead_Tanks_17 = new ol.format.GeoJSON();
var features_Overhead_Tanks_17 = format_Overhead_Tanks_17.readFeatures(json_Overhead_Tanks_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Overhead_Tanks_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Overhead_Tanks_17.addFeatures(features_Overhead_Tanks_17);
var lyr_Overhead_Tanks_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Overhead_Tanks_17, 
                style: style_Overhead_Tanks_17,
                popuplayertitle: 'Overhead_Tanks',
                interactive: true,
                title: '<img src="styles/legend/Overhead_Tanks_17.png" /> Overhead_Tanks'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_STPSabzalRoad_1.setVisible(true);lyr_STPUOBWorkinProgress_2.setVisible(true);lyr_Nalas_3.setVisible(true);lyr_Nala_Lines_4.setVisible(true);lyr_Ayoub_Stadium_Water_Supply_Interconnection_5.setVisible(true);lyr_Ayoub_Stadium_Water_Supply_Network_6.setVisible(true);lyr_Brewary_Water_Supply_Network_7.setVisible(true);lyr_Gawalmandi_Water_Supply_Network_8.setVisible(true);lyr_HazarGanji_Water_Supply_Network_9.setVisible(true);lyr_Mali_BaghWater_Supply_Network_10.setVisible(true);lyr_Nawan_Killi_Water_Supply_Network_11.setVisible(true);lyr_Pashtoonabad_Water_Supply_Network_12.setVisible(true);lyr_Sariab_Water_Supply_Network_13.setVisible(true);lyr_Satellite_Town_Water_Supply_Network_14.setVisible(true);lyr_Sewerage_Pipe_Lines_15.setVisible(true);lyr_GroundReservires_16.setVisible(true);lyr_Overhead_Tanks_17.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_STPSabzalRoad_1,lyr_STPUOBWorkinProgress_2,lyr_Nalas_3,lyr_Nala_Lines_4,lyr_Ayoub_Stadium_Water_Supply_Interconnection_5,lyr_Ayoub_Stadium_Water_Supply_Network_6,lyr_Brewary_Water_Supply_Network_7,lyr_Gawalmandi_Water_Supply_Network_8,lyr_HazarGanji_Water_Supply_Network_9,lyr_Mali_BaghWater_Supply_Network_10,lyr_Nawan_Killi_Water_Supply_Network_11,lyr_Pashtoonabad_Water_Supply_Network_12,lyr_Sariab_Water_Supply_Network_13,lyr_Satellite_Town_Water_Supply_Network_14,lyr_Sewerage_Pipe_Lines_15,lyr_GroundReservires_16,lyr_Overhead_Tanks_17];
lyr_STPSabzalRoad_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_STPUOBWorkinProgress_2.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Nalas_3.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_Nala_Lines_4.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_Ayoub_Stadium_Water_Supply_Interconnection_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Ayoub_Stadium_Water_Supply_Network_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Brewary_Water_Supply_Network_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Gawalmandi_Water_Supply_Network_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_HazarGanji_Water_Supply_Network_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Mali_BaghWater_Supply_Network_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Nawan_Killi_Water_Supply_Network_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Pashtoonabad_Water_Supply_Network_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Sariab_Water_Supply_Network_13.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Satellite_Town_Water_Supply_Network_14.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'STATUS': 'STATUS', 'Length': 'Length', 'Dia': 'Dia', 'Type': 'Type', 'Year_': 'Year_', 'Condition': 'Condition', 'Sub_Divion': 'Sub_Divion', 'Shape_Leng': 'Shape_Leng', 'cond': 'cond', });
lyr_Sewerage_Pipe_Lines_15.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_GroundReservires_16.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_Overhead_Tanks_17.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', });
lyr_STPSabzalRoad_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_STPUOBWorkinProgress_2.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_Nalas_3.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'snippet': 'TextEdit', });
lyr_Nala_Lines_4.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'snippet': 'TextEdit', });
lyr_Ayoub_Stadium_Water_Supply_Interconnection_5.set('fieldImages', {'OBJECTID': '', 'Id': '', 'STATUS': '', 'Length': '', 'Dia': '', 'Type': '', 'Year_': '', 'Condition': '', 'Sub_Divion': '', 'Shape_Leng': '', 'cond': '', });
lyr_Ayoub_Stadium_Water_Supply_Network_6.set('fieldImages', {'OBJECTID': '', 'Id': '', 'STATUS': '', 'Length': '', 'Dia': '', 'Type': '', 'Year_': '', 'Condition': '', 'Sub_Divion': '', 'Shape_Leng': '', 'cond': '', });
lyr_Brewary_Water_Supply_Network_7.set('fieldImages', {'OBJECTID': '', 'Id': '', 'STATUS': '', 'Length': '', 'Dia': '', 'Type': '', 'Year_': '', 'Condition': '', 'Sub_Divion': '', 'Shape_Leng': '', 'cond': '', });
lyr_Gawalmandi_Water_Supply_Network_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'STATUS': 'TextEdit', 'Length': 'TextEdit', 'Dia': 'TextEdit', 'Type': 'TextEdit', 'Year_': 'TextEdit', 'Condition': 'TextEdit', 'Sub_Divion': 'TextEdit', 'Shape_Leng': 'TextEdit', 'cond': 'TextEdit', });
lyr_HazarGanji_Water_Supply_Network_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'STATUS': 'TextEdit', 'Length': 'TextEdit', 'Dia': 'TextEdit', 'Type': 'TextEdit', 'Year_': 'TextEdit', 'Condition': 'TextEdit', 'Sub_Divion': 'TextEdit', 'Shape_Leng': 'TextEdit', 'cond': 'TextEdit', });
lyr_Mali_BaghWater_Supply_Network_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'STATUS': 'TextEdit', 'Length': 'TextEdit', 'Dia': 'TextEdit', 'Type': 'TextEdit', 'Year_': 'TextEdit', 'Condition': 'TextEdit', 'Sub_Divion': 'TextEdit', 'Shape_Leng': 'TextEdit', 'cond': 'TextEdit', });
lyr_Nawan_Killi_Water_Supply_Network_11.set('fieldImages', {'OBJECTID': '', 'Id': '', 'STATUS': '', 'Length': '', 'Dia': '', 'Type': '', 'Year_': '', 'Condition': '', 'Sub_Divion': '', 'Shape_Leng': '', 'cond': '', });
lyr_Pashtoonabad_Water_Supply_Network_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'STATUS': 'TextEdit', 'Length': 'TextEdit', 'Dia': 'TextEdit', 'Type': 'TextEdit', 'Year_': 'TextEdit', 'Condition': 'TextEdit', 'Sub_Divion': 'TextEdit', 'Shape_Leng': 'TextEdit', 'cond': 'TextEdit', });
lyr_Sariab_Water_Supply_Network_13.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'STATUS': 'TextEdit', 'Length': 'TextEdit', 'Dia': 'TextEdit', 'Type': 'TextEdit', 'Year_': 'TextEdit', 'Condition': 'TextEdit', 'Sub_Divion': 'TextEdit', 'Shape_Leng': 'TextEdit', 'cond': 'TextEdit', });
lyr_Satellite_Town_Water_Supply_Network_14.set('fieldImages', {'OBJECTID': '', 'Id': '', 'STATUS': '', 'Length': '', 'Dia': '', 'Type': '', 'Year_': '', 'Condition': '', 'Sub_Divion': '', 'Shape_Leng': '', 'cond': '', });
lyr_Sewerage_Pipe_Lines_15.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'snippet': '', });
lyr_GroundReservires_16.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'snippet': 'TextEdit', });
lyr_Overhead_Tanks_17.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'snippet': 'TextEdit', });
lyr_STPSabzalRoad_1.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_STPUOBWorkinProgress_2.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Nalas_3.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_Nala_Lines_4.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_Ayoub_Stadium_Water_Supply_Interconnection_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Ayoub_Stadium_Water_Supply_Network_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Brewary_Water_Supply_Network_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Gawalmandi_Water_Supply_Network_8.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_HazarGanji_Water_Supply_Network_9.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Mali_BaghWater_Supply_Network_10.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Nawan_Killi_Water_Supply_Network_11.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Pashtoonabad_Water_Supply_Network_12.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Sariab_Water_Supply_Network_13.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Satellite_Town_Water_Supply_Network_14.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Id': 'inline label - always visible', 'STATUS': 'no label', 'Length': 'no label', 'Dia': 'no label', 'Type': 'no label', 'Year_': 'no label', 'Condition': 'no label', 'Sub_Divion': 'no label', 'Shape_Leng': 'no label', 'cond': 'no label', });
lyr_Sewerage_Pipe_Lines_15.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_GroundReservires_16.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_Overhead_Tanks_17.set('fieldLabels', {'Name': 'inline label - always visible', 'description': 'inline label - always visible', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', });
lyr_Overhead_Tanks_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});