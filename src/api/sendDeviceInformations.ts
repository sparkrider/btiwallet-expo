import * as Device from "expo-device";
import { instance } from "./instance";

export async function sendDeviceInformations(token: string) {
  try {
    // Make a POST request with the push token
    return await instance.post("/devices/setup", {
      expoToken: token,

      deviceName: Device.deviceName,
      deviceBrand: Device.brand,
      deviceYearClass: Device.deviceYearClass,

      modelId: Device.modelId,
      modelName: Device.modelName,

      manufacturer: Device.manufacturer,
      totalMemory: Device.totalMemory,
    });
  } catch (error: any) {
    console.error(error.response);
  }
}
