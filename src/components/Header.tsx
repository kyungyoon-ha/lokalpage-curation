import React, { useState } from 'react'
import styled from '@emotion/styled'
import { MenuOutlined } from '@ant-design/icons'
import { useRouter } from 'next/router'
import { useUserContext } from '@/contexts/useUserContext'

const HeaderContainer = styled.header`
  width: 100vw;
  min-width: 320px;
  padding: 16px 0;
  background: #222;
  color: #fff;
  text-align: center;
  font-size: 1.5rem;
  font-weight: bold;
  z-index: 100;
  position: relative;
`

const MenuButton = styled.button`
  position: absolute;
  left: 24px;
  top: 16px;
  background: none;
  border: none;
  color: #fff;
  font-size: 2rem;
  cursor: pointer;
  z-index: 110;
`

const RightSection = styled.div`
  position: absolute;
  right: 24px;
  top: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  z-index: 110;
`

const AdminInfo = styled.span`
  color: #fff;
  font-size: 0.9rem;
  opacity: 0.8;
`

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`

const SidebarOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.3);
  z-index: 120;
`
const Sidebar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  width: 240px;
  height: 100vh;
  background: #fff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.08);
  z-index: 130;
  padding: 32px 16px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`

const SidebarMenuLink = styled.a<{ active?: boolean }>`
  color: ${({ active }) => (active ? '#1976d2' : '#222')};
  font-size: 1.1rem;
  font-weight: ${({ active }) => (active ? 700 : 600)};
  margin: 12px 0;
  text-decoration: ${({ active }) => (active ? 'underline' : 'none')};
  transition: color 0.2s;
  &:hover {
    color: #1976d2;
    text-decoration: underline;
  }
`

const Header: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const { admin, logout } = useUserContext()
  return (
    <>
      <HeaderContainer>
        <MenuButton onClick={() => setSidebarOpen(true)} aria-label="메뉴 열기">
          <MenuOutlined style={{ fontSize: 24 }} />
        </MenuButton>
        <span style={{ cursor: 'pointer' }} onClick={() => router.push('/')}>
          LOKALPAGE CURATION
        </span>

        {admin && (
          <RightSection>
            <AdminInfo>{admin.username}님</AdminInfo>
            <LogoutButton onClick={logout}>로그아웃</LogoutButton>
          </RightSection>
        )}
      </HeaderContainer>
      {sidebarOpen && (
        <>
          <SidebarOverlay onClick={() => setSidebarOpen(false)} />
          <Sidebar>
            <button
              style={{
                alignSelf: 'flex-end',
                fontSize: 20,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
              onClick={() => setSidebarOpen(false)}
            >
              ✕
            </button>
            <SidebarMenuLink
              href="/curation"
              active={router.pathname.startsWith('/curation')}
            >
              큐레이션
            </SidebarMenuLink>
            <SidebarMenuLink
              href="/package"
              active={router.pathname.startsWith('/package')}
            >
              패키지
            </SidebarMenuLink>
            <SidebarMenuLink
              href="/tour"
              active={router.pathname.startsWith('/tour')}
            >
              투어
            </SidebarMenuLink>
            <SidebarMenuLink onClick={logout}>로그아웃</SidebarMenuLink>
          </Sidebar>
        </>
      )}
    </>
  )
}

export default Header
