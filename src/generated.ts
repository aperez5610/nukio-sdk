/* AUTO-GENERATED FILE. DO NOT EDIT MANUALLY.
 * Generated from openapi.json
 */

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type GeneratedRequest = <T = any>(
  method: HttpMethod,
  path: string,
  data?: any
) => Promise<T>;

function buildPath(template: string, params: Record<string, string | number | boolean | undefined>) {
  let path = template;

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      throw new Error(`Missing required path parameter: ${key}`);
    }

    path = path.replace(`{${key}}`, encodeURIComponent(String(value)));
  }

  return path;
}

export function createAuthenticationApi(request: GeneratedRequest) {
  return {
    /** TOKEN */
    tOKEN: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/auth/login", {  });
      return request<T>("POST", path, data);
    },

  };
}

export function createDeviceApi(request: GeneratedRequest) {
  return {
    /** getallDevices */
    getallDevices: async <T = any>(): Promise<T> => {
      const path = buildPath("/device/getalldevices/authorization", {  });
      return request<T>("GET", path);
    },

    /** getDevice */
    getDevice: async <T = any>(deviceID: string | number): Promise<T> => {
      const path = buildPath("/device/getdevice/{deviceID}/authorization", { deviceID });
      return request<T>("GET", path);
    },

    /** getDeviceActivations */
    getDeviceActivations: async <T = any>(deviceID: string | number): Promise<T> => {
      const path = buildPath("/device/getdeviceactivations/{deviceID}/authorization", { deviceID });
      return request<T>("GET", path);
    },

    /** getDeviceActivations range */
    getDeviceActivationsRange: async <T = any>(deviceID: string | number, intervalStart: string | number, intervalSize: string | number): Promise<T> => {
      const path = buildPath("/device/getdeviceactivations/{deviceID}/{intervalStart}/{intervalSize}/authorization", { deviceID, intervalStart, intervalSize });
      return request<T>("GET", path);
    },

    /** createdevice */
    createdevice: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/device/createdevice/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** updatedevice */
    updatedevice: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/device/updatedevice/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** deletedevice */
    deletedevice: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/device/deletedevice/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** diagnostic */
    diagnostic: async <T = any>(deviceID: string | number): Promise<T> => {
      const path = buildPath("/device/diagnostic/{deviceID}/authorization", { deviceID });
      return request<T>("GET", path);
    },

    /** diagnosticall */
    diagnosticall: async <T = any>(): Promise<T> => {
      const path = buildPath("/device/diagnosticAll/authorization", {  });
      return request<T>("GET", path);
    },

    /** deviceMetadata */
    deviceMetadata: async <T = any>(deviceID: string | number, startTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/eventdata/devicemetadata/{deviceID}/{startTime}/{endTime}/authorization", { deviceID, startTime, endTime });
      return request<T>("GET", path);
    },

    /** deviceData */
    deviceData: async <T = any>(deviceID: string | number, statusCode: string | number, startTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/eventdata/devicedata/{deviceID}/{statusCode}/{startTime}/{endTime}/authorization", { deviceID, statusCode, startTime, endTime });
      return request<T>("GET", path);
    },

    /** deviceData range */
    deviceDataRange: async <T = any>(deviceID: string | number, statusCode: string | number, startTime: string | number, endTime: string | number, intervalStart: string | number, intervalSize: string | number): Promise<T> => {
      const path = buildPath("/eventdata/devicedata/{deviceID}/{statusCode}/{startTime}/{endTime}/{intervalStart}/{intervalSize}/authorization", { deviceID, statusCode, startTime, endTime, intervalStart, intervalSize });
      return request<T>("GET", path);
    },

    /** latest */
    latest: async <T = any>(deviceID: string | number): Promise<T> => {
      const path = buildPath("/eventdata/latest/{deviceID}/authorization", { deviceID });
      return request<T>("GET", path);
    },

    /** updateAddress */
    updateAddress: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/eventdata/updateaddress/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** lostVehicles */
    lostVehicles: async <T = any>(): Promise<T> => {
      const path = buildPath("/events/activations/lostVehicles/authorization", {  });
      return request<T>("GET", path);
    },

    /** feature engineCutoff */
    featureEngineCutoff: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/command/feature/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** send */
    send: async <T = any>(device: string | number, newStatusCode: string | number): Promise<T> => {
      const path = buildPath("/command/send/{device}/{newStatusCode}/authorization", { device, newStatusCode });
      return request<T>("GET", path);
    },

    /** createActivation */
    createActivation: async <T = any>(deviceID: string | number, newStatusCode: string | number): Promise<T> => {
      const path = buildPath("/events/createActivation/{deviceID}/{newStatusCode}/authorization", { deviceID, newStatusCode });
      return request<T>("GET", path);
    },

    /** firmwareUpdate */
    firmwareUpdate: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/command/firmware-update/authorization", {  });
      return request<T>("GET", path, data);
    },

  };
}

export function createUserApi(request: GeneratedRequest) {
  return {
    /** getUser */
    getUser: async <T = any>(userID: string | number): Promise<T> => {
      const path = buildPath("/user/getuser/{userID}/authorization", { userID });
      return request<T>("GET", path);
    },

    /** createUser */
    createUser: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/user/createuser/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** updateUser */
    updateUser: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/user/updateuser/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** deleteUser */
    deleteUser: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/user/deleteuser/authorization", {  });
      return request<T>("POST", path, data);
    },

  };
}

export function createGeozoneApi(request: GeneratedRequest) {
  return {
    /** getGeozone */
    getGeozone: async <T = any>(geozoneID: string | number): Promise<T> => {
      const path = buildPath("/geozone/getgeozone/{geozoneID}/authorization", { geozoneID });
      return request<T>("GET", path);
    },

    /** getGeozones */
    getGeozones: async <T = any>(): Promise<T> => {
      const path = buildPath("/geozone/getgeozones/authorization", {  });
      return request<T>("GET", path);
    },

    /** getGeozones range */
    getGeozonesRange: async <T = any>(intervalStart: string | number, intervalSize: string | number): Promise<T> => {
      const path = buildPath("/geozone/getgeozones/{intervalStart}/{intervalSize}/authorization", { intervalStart, intervalSize });
      return request<T>("GET", path);
    },

    /** createGeozone */
    createGeozone: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/geozone/creategeozone/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** updateGeozone */
    updateGeozone: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/geozone/updategeozone/authorization", {  });
      return request<T>("POST", path, data);
    },

    /** deleteGeozone */
    deleteGeozone: async <T = any>(data?: any): Promise<T> => {
      const path = buildPath("/geozone/deletegeozone/authorization", {  });
      return request<T>("POST", path, data);
    },

  };
}

export function createFleetsApi(request: GeneratedRequest) {
  return {
    /** groups */
    groups: async <T = any>(): Promise<T> => {
      const path = buildPath("/groups/authorization", {  });
      return request<T>("GET", path);
    },

    /** fleetMetadata */
    fleetMetadata: async <T = any>(startTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/eventdata/fleetmetadata/{startTime}/{endTime}/authorization", { startTime, endTime });
      return request<T>("GET", path);
    },

    /** fleetData */
    fleetData: async <T = any>(statusCode: string | number, startTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/eventdata/fleetdata/{statusCode}/{startTime}/{endTime}/authorization", { statusCode, startTime, endTime });
      return request<T>("GET", path);
    },

    /** fleetData range */
    fleetDataRange: async <T = any>(statusCode: string | number, startTime: string | number, endTime: string | number, intervalStart: string | number, intervalSize: string | number): Promise<T> => {
      const path = buildPath("/eventdata/fleetdata/{statusCode}/{startTime}/{endTime}/{intervalStart}/{intervalSize}/authorization", { statusCode, startTime, endTime, intervalStart, intervalSize });
      return request<T>("GET", path);
    },

    /** activations */
    activations: async <T = any>(): Promise<T> => {
      const path = buildPath("/events/activations/summary/authorization", {  });
      return request<T>("GET", path);
    },

    /** activations by time */
    activationsByTime: async <T = any>(startTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/events/activations/{startTime}/{endTime}/authorization", { startTime, endTime });
      return request<T>("GET", path);
    },

  };
}

export function createNotificationsApi(request: GeneratedRequest) {
  return {
    /** checkaccount */
    checkaccount: async <T = any>(accountID: string | number): Promise<T> => {
      const path = buildPath("/notificationqueue/checkaccount/{accountID}", { accountID });
      return request<T>("GET", path);
    },

    /** getMessages */
    getMessages: async <T = any>(): Promise<T> => {
      const path = buildPath("/notificationqueue/getMessages/authorization", {  });
      return request<T>("GET", path);
    },

    /** setMessages */
    setMessages: async <T = any>(): Promise<T> => {
      const path = buildPath("/notificationqueue/setMessages/authorization", {  });
      return request<T>("POST", path);
    },

    /** setViewed */
    setViewed: async <T = any>(messageID: string | number): Promise<T> => {
      const path = buildPath("/notificationqueue/setViewed/{messageID}/authorization", { messageID });
      return request<T>("GET", path);
    },

    /** register-push */
    registerPush: async <T = any>(pushType: string | number, pushID: string | number): Promise<T> => {
      const path = buildPath("/notification/register-push/{pushType}/{pushID}/authorization", { pushType, pushID });
      return request<T>("GET", path);
    },

    /** unregister-push */
    unregisterPush: async <T = any>(pushID: string | number): Promise<T> => {
      const path = buildPath("/unregister-push/{pushID}/authorization", { pushID });
      return request<T>("GET", path);
    },

    /** getDeviceNotifications */
    getDeviceNotifications: async <T = any>(startTime: string | number, endTime: string | number, deviceID: string | number): Promise<T> => {
      const path = buildPath("/notification/getdevicenotifications/{startTime}/{endTime}/{deviceID}/authorization", { startTime, endTime, deviceID });
      return request<T>("GET", path);
    },

    /** getAllPushNotifications */
    getAllPushNotifications: async <T = any>(): Promise<T> => {
      const path = buildPath("/notification/getallpushmobiles/authorization", {  });
      return request<T>("GET", path);
    },

    /** getNotifications */
    getNotifications: async <T = any>(startTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/notification/getnotifications/{startTime}/{endTime}/authorization", { startTime, endTime });
      return request<T>("GET", path);
    },

  };
}

export function createRoutesApi(request: GeneratedRequest) {
  return {
    /** routeUpdate */
    routeUpdate: async <T = any>(type: string | number, routeId: string | number, devicesOrGroups: string | number): Promise<T> => {
      const path = buildPath("/route/update/{type}/{routeId}/{devicesOrGroups}/authorization", { type, routeId, devicesOrGroups });
      return request<T>("POST", path);
    },

    /** getRoutes */
    getRoutes: async <T = any>(type: string | number, deviceID: string | number): Promise<T> => {
      const path = buildPath("/route/getRoutesToShowOnMap/{type}/{deviceID}/authorization", { type, deviceID });
      return request<T>("GET", path);
    },

  };
}

export function createPassengersApi(request: GeneratedRequest) {
  return {
    /** passengerCount */
    passengerCount: async <T = any>(beginTime: string | number, endTime: string | number): Promise<T> => {
      const path = buildPath("/device/getallpassengercount/{beginTime}/{endTime}/authorization", { beginTime, endTime });
      return request<T>("GET", path);
    },

  };
}

export function createAccountStatusApi(request: GeneratedRequest) {
  return {
    /** getMonitorMetadata */
    getMonitorMetadata: async <T = any>(): Promise<T> => {
      const path = buildPath("/metrics/getMonitorMetaData/authorization", {  });
      return request<T>("GET", path);
    },

  };
}

export function createGeneratedApis(request: GeneratedRequest) {
  return {
    authentication: createAuthenticationApi(request),
    device: createDeviceApi(request),
    user: createUserApi(request),
    geozone: createGeozoneApi(request),
    fleets: createFleetsApi(request),
    notifications: createNotificationsApi(request),
    routes: createRoutesApi(request),
    passengers: createPassengersApi(request),
    accountStatus: createAccountStatusApi(request),
  };
}

