import { getApi } from "@/config/ky";
import { DashboardRes, ReportActivityRes, ReportCourseRes, ReportOverviewRes, ReportProgressRes } from "../responses/dashboard-res";
import { ApiResult } from "../responses/api-res";

class DashboardAPIs {

  public async getDashboardData(): Promise<DashboardRes> {
    const api = await getApi();
    const reqPath = `api/dashboard`;
    const res = await api.get<DashboardRes>(
      reqPath,
    ).json<ApiResult<DashboardRes>>();
    return res.data;
  }

  public async getReportProgress(req: {
    period?: string;
  }): Promise<ReportProgressRes> {
    const api = await getApi();
    const reqPath = `api/dashboard/reports/progress`;
    const params: Record<string, any> = {
      period: req.period || 'all',
    };
    const res = await api.get<ReportProgressRes>(
      reqPath,
      {
        searchParams: params,
      }
    ).json<ApiResult<ReportProgressRes>>();
    return res.data;
  }

  public async getReportOverview(req: {
    period?: string;
  }): Promise<ReportOverviewRes> {
    const api = await getApi();
    const reqPath = `api/dashboard/reports/overview`;
    const params: Record<string, any> = {
      period: req.period || 'all',
    };
    const res = await api.get<ReportOverviewRes>(
      reqPath,
      {
        searchParams: params,
      }
    ).json<ApiResult<ReportOverviewRes>>();
    return res.data;
  }

  public async getReportActivity(req: {
    page?: number;
    limit?: number;
  }): Promise<ReportActivityRes> {
    const api = await getApi();
    const reqPath = `api/dashboard/reports/activities`;
    const params: Record<string, any> = {
      page: req.page || 1,
      limit: req.limit || 10,
    };
    const res = await api.get<ReportActivityRes>(
      reqPath,
      {
        searchParams: params,
      }
    ).json<ApiResult<ReportActivityRes>>();
    return res.data;
  }

  public async getReportCourse(): Promise<ReportCourseRes> {
    const api = await getApi();
    const reqPath = `api/dashboard/reports/courses`;
    const res = await api.get<ReportCourseRes>(
      reqPath,
    ).json<ApiResult<ReportCourseRes>>();
    return res.data;
  }
}

export const dashboardAPIs = new DashboardAPIs();