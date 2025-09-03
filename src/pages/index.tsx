import React from 'react'
import { Card, Typography, Button, Form, Input, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useRouter } from 'next/router'
import { useUserContext } from '@/contexts/useUserContext'

import { useMutation } from '@tanstack/react-query'
import { css } from '@emotion/react'
import { fetchIssueAdminAccessToken } from '@/lib/admin'

const { Title, Paragraph } = Typography

const Home = () => {
  const router = useRouter()
  const { setAuthToken } = useUserContext()
  const [form] = Form.useForm()

  const { mutate: login, isPending } = useMutation({
    mutationFn: fetchIssueAdminAccessToken,
    onSuccess: (data) => {
      const newAuthToken = data?.accessToken
      if (!newAuthToken) return
      localStorage.setItem('authToken', newAuthToken)
      setAuthToken(newAuthToken)

      const redirectUrl = router.query.redirect
        ? decodeURIComponent(router.query.redirect as string)
        : '/workspace/curation'

      message.success('로그인 성공!')
      router.push(redirectUrl)
    },
    onError: (error: Error) => {
      message.error(error.message)
    },
  })

  const handleLogin = (values: { username: string; password: string }) => {
    login(values)
  }

  // 로그인 폼
  return (
    <div css={WrapperCSS}>
      <Card css={CardCSS}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Title
            level={1}
            style={{
              fontWeight: 900,
              fontSize: 32,
              color: '#1976d2',
              marginBottom: 8,
            }}
          >
            LOKALPAGE CURATION
          </Title>
          <Paragraph style={{ color: '#666', margin: 0 }}>
            관리자 로그인
          </Paragraph>
        </div>

        <Form form={form} onFinish={handleLogin} layout="vertical" size="large">
          <Form.Item
            name="username"
            rules={[{ required: true, message: '사용자명을 입력하세요' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="사용자명"
              style={{ height: 48 }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '비밀번호를 입력하세요' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="비밀번호"
              style={{ height: 48 }}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={isPending}
              css={ButtonCSS}
            >
              로그인
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Home

const WrapperCSS = css`
  background: linear-gradient(135deg, #f5faff 0%, #e3eafc 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`

const CardCSS = css`
  width: 100%;
  max-width: 400px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`

const ButtonCSS = css`
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
`
