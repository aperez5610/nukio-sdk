import axios, { type AxiosInstance } from "axios";
import { createGeneratedApis } from "./generated";

export type NukioConfig = {
  baseUrl?: string;
  token?: string;
};

export type LoginRequest = {
  accountID: string;
  userID: string;
  password: string;
};

export class NukioClient {
  private http: AxiosInstance;
  private token?: string;

  public api: ReturnType<typeof createGeneratedApis>;

  constructor(config: NukioConfig = {}) {
    this.token = config.token;

    this.http = axios.create({
      baseURL: config.baseUrl ?? "https://app.nukio.mx/api/v1",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "nukio-sdk"
      }
    });

    this.api = createGeneratedApis(this.request.bind(this));
  }

  setToken(token: string) {
    this.token = token;
  }

  private authPath(path: string) {
    if (!this.token) return path;
    return path.replace("/authorization", `/${this.token}`);
  }

  async login(payload: LoginRequest) {
    const res = await this.http.post("/auth/login", payload);
    if (res.data?.token) this.token = res.data.token;
    return res.data;
  }

  async getAllDevices() {
    return this.api.device.getallDevices();
  }

  async getDevice(deviceID: string) {
    return this.api.device.getDevice(deviceID);
  }

  async request<T = any>(
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    path: string,
    data?: any
  ): Promise<T> {
    const res = await this.http.request({
      method,
      url: this.authPath(path),
      data
    });

    return res.data;
  }
}

export default NukioClient;
