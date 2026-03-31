import { authApis } from "@/apis/gateways/auth-apis";
import { ApiResult } from "@/apis/responses/api-res";
import { buildCorsHeaders } from "@/lib/cors";
import { cookies } from "next/headers";

export const OPTIONS = async (request: Request) => {
  return new Response(null, { status: 204, headers: buildCorsHeaders(request) });
};

export const POST = async (request: Request) => {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('refreshToken')?.value;
    const data = await request.json();
    const forced = data.forced;
    if (forced) {
      const successResponse = {
        message: "Logout successful!"
      };

      cookieStore.set({
        name: 'user',
        value: '',
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 0,
      })

      cookieStore.set({
        name: 'accessToken',
        value: '',
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 0,
      })

      cookieStore.set({
        name: 'refreshToken',
        value: '',
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 0,
      })

      cookieStore.set({
        name: 'logoutType',
        value: 'forced',
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 10,
      })

      return Response.json(successResponse, {
        status: 200,
      })

    } else {
      try {
        await authApis.logout({ refreshToken: refreshToken || '' });
        const successResponse = {
          message: "Logout successful!"
        };
        cookieStore.set({
          name: 'user',
          value: '',
          path: '/',
          httpOnly: true,
          sameSite: 'lax',
          maxAge: 0,
        })

        cookieStore.set({
          name: 'accessToken',
          value: '',
          path: '/',
          httpOnly: true,
          sameSite: 'lax',
          maxAge: 0,
        })

        cookieStore.set({
          name: 'refreshToken',
          value: '',
          path: '/',
          httpOnly: true,
          sameSite: 'lax',
          maxAge: 0,
        })

        cookieStore.set({
          name: 'logoutType',
          value: 'normal',
          path: '/',
          httpOnly: true,
          sameSite: 'lax',
          maxAge: 10,
        })

        return Response.json(successResponse, {
          status: 200,
        });
      } catch (error) {
        console.error('Logout Spring error:', error);

        const errorResponse: ApiResult<null> = {
          data: null,
          message: "Internal server error during logout!"
        };
        return Response.json(errorResponse, { status: 500 });
      }
    }


  } catch (error) {
    console.error('Logout Next error:', error);

    const errorResponse: ApiResult<null> = {
      data: null,
      message: "Internal server error during logout!"
    };
    return Response.json(errorResponse, { status: 500 });
  }
};