import { getApi } from "@/config/ky";
import { AIChatReq } from "../requests/ai-req";
import { AIAnalyzeRes, AIChatRes, AIMindMapRes } from "../responses/ai-res";
import { ApiResult } from "../responses/api-res";

class AIApis {

  public async AIChat(req: AIChatReq): Promise<AIChatRes> {
    const api = await getApi();
    const reqPath = `api/agent/chat`;
    const res = await api.post<AIChatRes>(
      reqPath, {
      json: {
        lessonId: req.lessonId,
        userMessage: req.userMessage
      }
    }
    ).json<ApiResult<AIChatRes>>();
    return res.data;
  }

  public async AIMindMap(req: {
    lessonId: string;
  }
  ): Promise<AIMindMapRes> {
    const api = await getApi();
    const reqPath = `api/agent/mindmap/${req.lessonId}`;
    const res = await api.get<AIMindMapRes>(
      reqPath,
    ).json<ApiResult<AIMindMapRes>>();
    return res.data;
  }

  public async AIAnalyze(req: {
    lessonId: string;
  }): Promise<AIAnalyzeRes> {
    const api = await getApi();
    const reqPath = `api/agent/analyzer/${req.lessonId}`;
    const res = await api.get<AIAnalyzeRes>(
      reqPath,
    ).json<ApiResult<AIAnalyzeRes>>();
    return res.data;
  }
}

export const aiApis = new AIApis();