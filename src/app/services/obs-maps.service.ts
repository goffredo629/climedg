import { Injectable } from '@angular/core';
// import olMap from 'ol/Map';
// import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import ImageWMS from 'ol/source/ImageWMS';
import ImageLayer from 'ol/layer/Image';
import OSM from 'ol/source/OSM';

@Injectable({ providedIn: 'root' })

export class ObsMapsService {
  // urlGeoserver: string = 'http://gisaria.rse-web.it:8080/geoserver/wms'  //ruapuke
  urlGeoserver: string = 'http://gisclm.rse-web.it/geoserver/wms'  //guam.cloud
  nomelayerO: string = 'CLIMEDP:tasmax_obs_eobs_YEA_1971_2000_vabs'

  layer_osm_obs = new TileLayer({ source: new OSM() });
  layer_osm_mod = new TileLayer({ source: new OSM() });
  layer_osm_fut = new TileLayer({ source: new OSM() });

  wmsRegioni_obs = new ImageLayer({
    opacity: 0.7, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'regioni_EPSG3857_short_black' }
    })
  });

  wmsRegioni_mod = new ImageLayer({
    opacity: 0.7, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'regioni_EPSG3857_short_black' }
    })
  });

  wmsRegioni_fut = new ImageLayer({
    opacity: 0.7, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'regioni_EPSG3857_short_black' }
    })
  });

  wmsItalia_obs = new ImageLayer({
    opacity: 0.7, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'stato_EPSG3857' }
    })
  });
  wmsItalia_mod = new ImageLayer({
    opacity: 0.7, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'stato_EPSG3857' }
    })
  });
  wmsItalia_fut = new ImageLayer({
    opacity: 0.7, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'stato_EPSG3857' }
    })
  });


  wmsObs = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': this.nomelayerO }
    })
  });

  wmsMod = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'CLIMEDP:tasmax_rcp85_mod_eucordex_YEA_1971_2000_vabs' }
    })
  });

  wmsMod_std = new ImageLayer({
    opacity: 0.9, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'CLIMEDP:tasmax_rcp85_mod_eucordex_yea_1971_2000_std' }
    })
  });

  wmsFut = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'CLIMEDP:tasmax_rcp85_mod_eucordex_YEA_2021_2050_vabs' }
    })
  });

  wmsFut_std = new ImageLayer({
    opacity: 0.9, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': 'CLIMEDP:tasmax_rcp85_mod_eucordex_yea_2021_2050_std' }
    })
  });


  // layersObs  = [this.layer_osm_obs,this.wmsRegioni_obs, this.wmsObs, this.wmsItalia_obs];
  // layersMod  = [this.layer_osm_mod,this.wmsRegioni_mod, this.wmsMod, this.wmsItalia_mod, this.wmsMod_std];
  // layersFut  = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut,this.wmsFut_std];
  layersObs = [this.layer_osm_obs, this.wmsRegioni_obs, this.wmsObs, this.wmsItalia_obs];
  layersMod = [this.layer_osm_mod, this.wmsRegioni_mod, this.wmsMod, this.wmsItalia_mod, this.wmsMod_std];
  layersFut = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut, this.wmsFut_std];
  // layersObs  = [this.layer_osm_obs, this.wmsRegioni_obs];
  // // layersMod  = [this.layer_osm,this. wmsRegioni, this.wmsMod, this.wmsItalia, this.wmsMod_std];
  // layersMod  = [this.layer_osm_mod];
  // // layersFut  = [this.layer_osm_fut, this.wmsRegioni, this.wmsFut, this.wmsItalia,this.wmsFut_std];
  // layersFut  = [this.layer_osm_fut];

  constructor() { }

  getMapObs() { return this.layersObs; }
  getMapMod() { return this.layersMod; }
  getMapFut() { return this.layersFut; }
}
