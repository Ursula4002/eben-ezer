import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'testimonies.create': { paramsTuple: [ParamValue]; params: {'day': ParamValue} }
    'testimonies.store': { paramsTuple?: []; params?: {} }
    'retrospective': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'testimonies.create': { paramsTuple: [ParamValue]; params: {'day': ParamValue} }
    'retrospective': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'testimonies.create': { paramsTuple: [ParamValue]; params: {'day': ParamValue} }
    'retrospective': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'testimonies.store': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}