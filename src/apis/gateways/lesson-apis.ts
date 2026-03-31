import { getApi } from "@/config/ky";
import { ApiResult } from "../responses/api-res";
import { Answer, Quiz, QuizResult, TranscriptItem } from "@/types/main-flow";
import { LessonPlaybackRes } from "../responses/lesson-res";
import { MessageType } from "@/types/chat-types";

class LessonApis {

  public async getLessonPlayBack(req: {
    lessonId: string;
  }): Promise<LessonPlaybackRes> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/playback`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<LessonPlaybackRes>>();
    return res.data;
  }

  public async getLessonTranscripts(req: {
    lessonId: string;
  }): Promise<TranscriptItem[]> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/transcripts`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<TranscriptItem[]>>();
    return res.data;
  }

  public async getHistoryLessonChat(req: {
    lessonId: string;
  }): Promise<MessageType[]> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/chat`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<MessageType[]>>();
    return res.data;
  }

  public async markLearnVideoCompleted(req: {
    lessonId: string;
  }): Promise<void> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/progress/video_completed`;
    await api.patch(
      reqPath,
    ).json<ApiResult<void>>();
  }

  public async markLearnLessonCompleted(req: {
    lessonId: string;
  }): Promise<void> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/progress/complete`;
    await api.patch(
      reqPath,
    ).json<ApiResult<void>>();
  }

  public async saveVideoProgress(req: {
    lessonId: string;
    currentTime: number;
  }): Promise<void> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/progress/video_time`;
    await api.patch(
      reqPath,
      {
        json: { currentTime: req.currentTime }
      }
    ).json<ApiResult<void>>();
  }

  public async getQuizOfLesson(req: {
    lessonId: string;
  }): Promise<Quiz> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/quiz`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<Quiz>>();
    return res.data;
  }

  public async submitQuizAnswers(req: {
    lessonId: string;
    answers: Answer[];
  }): Promise<QuizResult> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/quiz/submit`;
    const res = await api.post(
      reqPath,
      {
        json: { answers: req.answers }
      }
    ).json<ApiResult<QuizResult>>();
    return res.data;
  }

  public async getQuizAttemptHistory(req: {
    lessonId: string;
  }): Promise<QuizResult[]> {
    const api = await getApi();
    const reqPath = `api/lessons/${req.lessonId}/quiz/history`;
    const res = await api.get(
      reqPath,
    ).json<ApiResult<QuizResult[]>>();
    return res.data;
  }
}

export const lessonApis = new LessonApis();