import { forcedSignOut, refreshToken } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"
import camelcaseKeys from "camelcase-keys"
import ky from "ky"
import envConfig from "./config"

const kyDefault = ky.create({
  mode: "cors",
  credentials: "include",
  timeout: 600_000, // 1 minutes
  parseJson(text) {
    return camelcaseKeys(JSON.parse(text), { deep: true })
  },
})

function isValueRecord(value: unknown): value is Record<string, unknown> {
  if (!value) return false
  return typeof value === "object" && Object.keys(value).length > 0
}

const kyInstance = kyDefault.extend({
  prefixUrl: envConfig.NEXT_PUBLIC_API_ENDPOINT,
  hooks: {
    beforeRequest: [
      async (request) => {
        if (!["POST", "PUT"].includes(request.method)) return request
        try {
          const json = await request.clone().json()
          if (!isValueRecord(json)) return request
          const camelcase = JSON.stringify(camelcaseKeys(json, { deep: true }))
          return new Request(request, {
            body: camelcase,
          })
        } catch (_error) {
          return request
        }
      },
    ],
    afterResponse: [
      async (_request, _option, response) => {
        // 401: Unauthorized
        if (response.status === 401) {
          console.error("Session expired, please login again");
          await forcedSignOut()
        }
        return response
      },
    ],
  }
})

const apiClientAuth = kyInstance.extend({
  hooks: {
    beforeRequest: [
      (request) => {
        const token = useAuthStore.getState().accessToken;
        if (token) {
          request.headers.set("Authorization", `Bearer ${token}`);
        }
      },
    ],
  },
});

const apiPublic = kyInstance;

const kyLocalInstance = kyDefault.extend({
  prefixUrl: envConfig.NEXT_PUBLIC_BASE_URL,
  hooks: {
    beforeRequest: [
      async (request) => {
        if (!["POST", "PUT"].includes(request.method)) return request
        try {
          const json = await request.clone().json()
          if (!isValueRecord(json)) return request
          const camelcase = JSON.stringify(camelcaseKeys(json, { deep: true }))
          return new Request(request, {
            body: camelcase,
          })
        } catch (_error) {
          return request
        }
      },
    ],
    afterResponse: [
      async (_request, _option, response) => {
        // 401: Unauthorized
        if (response.status === 401) {
          console.error("Session expired, please login again");
          await forcedSignOut();
        }
        return response
      },
    ],
  }
})

const getApi = async () => {
  if (typeof window !== "undefined") {
    return apiClientAuth;
  }
  const { createApiServerAuth } = await import("./ky-server");
  return await createApiServerAuth();
}

export { kyInstance, kyLocalInstance, apiClientAuth, apiPublic, getApi }