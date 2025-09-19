import config from './config.ts'
import '@giro3d/piero/piero.css'

import { createPieroApp } from '@giro3d/piero'
import { Tour, IFCLoader, CityJSONLoader, PLYLoader, PotreeLoader } from '@giro3d/piero/modules'

const modules = [
  new Tour(),
  new IFCLoader(),
  new CityJSONLoader(),
  new PLYLoader(),
  new PotreeLoader(),
]

createPieroApp({
  container: '#app',
  configuration: config,
  baseUrl: 'http://localhost:8080/',
  modules,
}).catch(console.error)
