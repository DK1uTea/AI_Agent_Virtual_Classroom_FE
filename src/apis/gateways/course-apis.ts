import { getApi } from "@/config/ky";
import { CourseListRes } from "../responses/course-res";
import { ApiResult } from "../responses/api-res";
import { Course, SortOrder } from "@/types/main-flow";

class CourseApis {

  public async listCourse(req: {
    page?: number;
    limit?: number;
    title?: string;
    category?: string;
    level?: string;
    sortOrder?: SortOrder;
  }): Promise<CourseListRes> {
    const api = await getApi();
    const reqPath = `api/courses`;
    const params: Record<string, any> = {
      page: req.page || 1,
      limit: req.limit || 10,
    };
    if (req.title) params.title = req.title;
    if (req.category) params.category = req.category;
    if (req.level) params.level = req.level;
    if (req.sortOrder) params.sortOrder = req.sortOrder;

    const res = await api.get(
      reqPath,
      {
        searchParams: params,
      }
    ).json<ApiResult<CourseListRes>>();
    return res.data;
  }

  public async courseDetail(req: {
    id: string;
  }): Promise<Course> {
    const api = await getApi();
    const reqPath = `api/courses/${req.id}/details`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<Course>>();
    return res.data;
  }

  public async myEnrolledCourses(): Promise<Course[]> {
    const api = await getApi();
    const reqPath = `api/courses/me/enrollments`;
    const res = await api.get(reqPath).json<ApiResult<Course[]>>();
    return res.data;
  }

  public async enrollCourse(req: {
    courseId: string;
  }): Promise<Course> {
    const api = await getApi();
    const reqPath = `api/courses/${req.courseId}/enroll`;
    const res = await api.post(
      reqPath,
    ).json<ApiResult<Course>>();
    return res.data;
  }

  public async cancelEnrollCourse(req: {
    courseId: string;
  }): Promise<void> {
    const api = await getApi();
    const reqPath = `api/courses/${req.courseId}/cancel-enrollment`;
    await api.post(
      reqPath,
    ).json<ApiResult<void>>();
  }

  public async getAvailableCategories(): Promise<string[]> {
    const api = await getApi();
    const reqPath = `api/courses/categories`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<string[]>>();
    return res.data;
  }
}

export const courseApis = new CourseApis();