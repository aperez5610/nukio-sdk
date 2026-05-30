import axios, { type AxiosInstance } from "axios";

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

  constructor(config: NukioConfig = {}) {
    this.token = config.token;

    this.http = axios.create({
      baseURL: config.baseUrl ?? "https://app.nukio.mx/api/v1",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "nukio-sdk"
      }
    });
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
    const res = await this.http.get(
      this.authPath("/device/getalldevices/authorization")
    );
    return res.data;
  }

  async getDevice(deviceID: string) {
    const res = await this.http.get(
      this.authPath(`/device/getdevice/${deviceID}/authorization`)
    );
    return res.data;
  }

  async request<T = any>(
    method: "GET" | "POST" | "PUT" | "DELETE",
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
