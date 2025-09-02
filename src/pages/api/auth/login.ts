import { NextApiRequest, NextApiResponse } from 'next'

interface LoginRequest {
  username: string
  password: string
}

interface LoginResponse {
  success: boolean
  error?: string
  data?: {
    accessToken: string
    user: {
      id: string
      username: string
    }
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<LoginResponse>,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' })
  }

  try {
    const { username, password } = req.body as LoginRequest

    // 간단한 인증 로직 (실제로는 데이터베이스에서 확인해야 함)
    if (username === 'admin' && password === 'password') {
      const accessToken = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      const response: LoginResponse = {
        success: true,
        data: {
          accessToken,
          user: {
            id: '1',
            username: 'admin',
          },
        },
      }

      res.status(200).json(response)
    } else {
      res
        .status(401)
        .json({ success: false, error: '잘못된 사용자명 또는 비밀번호입니다.' })
    }
  } catch (error) {
    console.error('Login API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
