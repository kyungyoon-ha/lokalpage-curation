import { createContext, ReactNode, useContext } from 'react'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { Admin } from '@/protocol/proto-typescript/it/lokalpage/tour/message/v1/admin'
import { useEffect, useState } from 'react'
import { message } from 'antd'
import getLocalStorage from '@/lib/getLocalStorage'
import { fetchGetMyInfo } from '@/lib/admin'

interface UserContextType {
  admin?: Admin
  authToken: string | null
  setAuthToken: (authToken: string | null) => void
  logout: () => void
}

const UserContext = createContext<UserContextType | null>(null)

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter()
  const isLoginPage = router.pathname === '/' || router.pathname === '/sign-up'
  const isWorkspaceRoute = router.pathname.startsWith('/workspace')
  const [authToken, setAuthToken] = useState<string | null>(null)
  console.log('isLoginPage', isLoginPage)
  console.log('isWorkspaceRoute', isWorkspaceRoute)
  useEffect(() => {
    const initAuthToken = getLocalStorage('authToken')
    if (authToken !== initAuthToken) {
      setAuthToken(initAuthToken)
    }
  }, [authToken])

  const { data } = useQuery({
    queryKey: ['get-my-info', authToken],
    queryFn: () => fetchGetMyInfo(authToken),
    enabled: !isLoginPage && !isWorkspaceRoute && !!authToken,
  })

  const logout = () => {
    router.replace('/')
    localStorage.removeItem('authToken')
    setAuthToken(null)
  }

  useEffect(() => {
    const initToken = getLocalStorage('authToken')
    if (!isLoginPage && isWorkspaceRoute && !initToken) {
      setAuthToken(null)
      message.warning('다시 로그인해 주세요.')
      router.replace('/')
    }

    if (
      isLoginPage &&
      isWorkspaceRoute &&
      initToken &&
      initToken !== authToken
    ) {
      message.success('이미 로그인 되었습니다.')
      router.push('/workspace/curation')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authToken])

  const contextValue: UserContextType = {
    admin: data?.admin,
    authToken,
    setAuthToken,
    logout,
  }

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  )
}

export const useUserContext = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUserContext must be used within a UserProvider')
  }
  return context
}
