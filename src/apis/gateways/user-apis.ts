import { getApi } from "@/config/ky";
import { ApiResult } from "../responses/api-res";
import { User } from "@/types/user-types";
import { UpdateUserType } from "@/schemaValidations/user.schema";

class UserApis {

  public async getUserProfile(): Promise<User> {
    const api = await getApi();
    const reqPath = 'api/v1/me';
    const res = await api.get(
      reqPath,
    ).json<ApiResult<User>>();
    return res.data;
  }

  public async updateUserProfile(req: {
    data: UpdateUserType;
  }): Promise<User> {
    const api = await getApi();
    const reqPath = 'api/v1/me';
    const res = await api.patch(reqPath, {
      json: req.data
    }).json<ApiResult<User>>();
    return res.data;
  }
}

export const userApis = new UserApis();