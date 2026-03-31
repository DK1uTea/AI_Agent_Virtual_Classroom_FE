import { courseApis } from "@/apis/gateways/course-apis";
import { getErrorJson, isHTTPError } from "@/lib/exception/http-error";
import { useQuery } from "@tanstack/react-query";

export const useGetMyCourse = () => {
  return useQuery({
    queryKey: ['my-courses'],
    enabled: true,
    queryFn: async () => {
      try {
        const res = await courseApis.myEnrolledCourses();
        return res;
      } catch (error) {
        console.error('Error fetching my courses: ', error);
        if (isHTTPError(error)) {
          await getErrorJson(error).then((res) => {
            console.error('Error fetching my courses details: ', res.message);
          })
        }
        throw error;
      }
    }
  })
}