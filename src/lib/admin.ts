import api from '@/lib/api'
import { GetMyInfo_GetMyInfoResponse } from '@/protocol/proto-typescript/it/lokalpage/tour/service/admin/v1/get_my_info'
import {
  IssueAdminAccessToken_IssueAdminAccessTokenRequest,
  IssueAdminAccessToken_IssueAdminAccessTokenResponse,
} from '@/protocol/proto-typescript/it/lokalpage/tour/service/admin/v1/issue_admin_access_token'

export const fetchGetMyInfo = async (
  authToken: string | null,
): Promise<GetMyInfo_GetMyInfoResponse> => {
  const response = await api.post<GetMyInfo_GetMyInfoResponse>(
    '/get-my-info',
    {},
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    },
  )
  return response.data
}

export const fetchIssueAdminAccessToken = async (
  payload: IssueAdminAccessToken_IssueAdminAccessTokenRequest,
): Promise<IssueAdminAccessToken_IssueAdminAccessTokenResponse> => {
  const response =
    await api.post<IssueAdminAccessToken_IssueAdminAccessTokenResponse>(
      '/issue-admin-access-token',
      payload,
    )
  return response.data
}
