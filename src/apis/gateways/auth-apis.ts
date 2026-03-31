
import { LoginReq, LogoutNextServerReq, RegisterReq } from "../requests/auth-req";
import { AuthRes, RefreshRes } from "../responses/auth-res";
import { ApiResult } from "../responses/api-res";
import { kyInstance, kyLocalInstance, getApi } from "@/config/ky";
import { User } from "@/types/user-types";

class AuthApis {

  public async register(req: RegisterReq): Promise<AuthRes> {
    const reqPath = `api/v1/auth/signup`;
    const res = await kyInstance.post<RegisterReq>(reqPath, {
      json: req,
    }).json<ApiResult<AuthRes>>();
    return res.data;
  }

  public async login(req: LoginReq): Promise<AuthRes> {
    const reqPath = `api/v1/auth/login`;
    const res = await kyInstance.post<LoginReq>(reqPath, {
      json: req,
    }).json<ApiResult<AuthRes>>();
    return res.data;
  }

  public async refresh(req: {
    refreshToken: string;
  }): Promise<RefreshRes> {
    const api = await getApi();
    const reqPath = `api/v1/auth/refresh`;
    const res = await api.post(reqPath, {
      json: {
        token: req.refreshToken
      }
    }).json<ApiResult<RefreshRes>>();
    return res.data;
  }

  public async refreshNextServer(): Promise<RefreshRes> {
    const reqPath = 'api/auth/refresh';
    const res = await kyLocalInstance.post(reqPath).json<ApiResult<RefreshRes>>();
    return res.data;
  }

  public async logout(req: {
    refreshToken: string;
  }): Promise<void> {
    const api = await getApi();
    const reqPath = `api/v1/auth/logout`;
    await api.post(reqPath, {
      json: {
        token: req.refreshToken
      }
    });
  }

  public async reqSetAuthNextServer(req: {
    user: User;
    accessToken: string;
    refreshToken: string;
  }): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
  }> {
    const reqPath = 'api/auth';
    const res = await kyLocalInstance.post(reqPath, {
      json: req,
    }).json<ApiResult<{
      user: User;
      accessToken: string;
      refreshToken: string;
    }>>();
    return res.data;
  }

  public async getAuthFromNextServer(): Promise<{
    isAuth: boolean;
    user: User;
    accessToken: string;
    refreshToken: string;
  }> {
    const reqPath = 'api/auth';
    const res = await kyLocalInstance.get(reqPath).json<ApiResult<{
      isAuth: boolean;
      user: User;
      accessToken: string;
      refreshToken: string;
    }>>();
    return res.data;
  }

  public async logoutNextServer(req: LogoutNextServerReq) {
    const reqPath = 'api/auth/logout';
    await kyLocalInstance.post(reqPath, {
      json: { forced: req.forced }
    })
  }

  public async forgotPassword(req: { email: string }): Promise<void> {
    const reqPath = 'api/v1/auth/forgot-password';
    await kyInstance.post(reqPath, {
      json: req
    })
  }

  public async resetPassword(req: { newPassword: string, token: string }): Promise<void> {
    const reqPath = 'api/v1/auth/reset-password';
    await kyInstance.post(reqPath, {
      json: req
    })
  }

  public async OAuthLogin(req: {
    code: string;
  }): Promise<AuthRes> {
    const reqPath = `api/v1/auth/oauth2/exchange`
    const params: Record<string, any> = {
      code: req.code
    }
    const res = await kyInstance.post(
      reqPath,
      {
        searchParams: params
      }
    ).json<ApiResult<AuthRes>>()
    return res.data
  }
}

export const authApis = new AuthApis();