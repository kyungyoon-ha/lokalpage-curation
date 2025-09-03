import { css } from '@emotion/react'
import { Button, Flex, Menu } from 'antd'
import { useEffect, useState } from 'react'
import { Package } from '@/types/package'
import { Schedule } from '@/types/schedule'

interface Props {
  pkg: Package
  schedules: Schedule[]
  setShowSummary: (showSummary: boolean) => void
  showSummary: boolean
}

const PackageDetailHeader = ({
  pkg,
  schedules,
  setShowSummary,
  showSummary,
}: Props) => {
  const [activeSection, setActiveSection] = useState('schedule')

  const handleMenuClick = (sectionId: string) => {
    const element = document.getElementById(sectionId)

    if (element) {
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - 70

      try {
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })

        setTimeout(() => {
          document.body.scrollTop = offsetPosition
        }, 200)
      } catch (error) {
        console.error('Scroll error:', error)
      }
    } else {
      console.error('Element not found for section:', sectionId)
    }
  }

  const menuItems = [
    { key: 'schedule', label: '일정' },
    { key: 'info', label: '상세정보' },
    { key: 'coupon', label: '쿠폰' },
    { key: 'quotation', label: '견적' },
  ]

  useEffect(() => {
    const sections = ['schedule', 'info', 'coupon', 'quotation']

    const observer = new IntersectionObserver(
      (entries) => {
        // 교차하는 섹션들 중에서 가장 위에 있는 것을 선택
        const intersectingSections = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => ({
            id: entry.target.id,
            top: entry.boundingClientRect.top,
          }))
          .sort((a, b) => a.top - b.top) // top 값이 작을수록 위에 있음

        if (intersectingSections.length > 0) {
          const topSection = intersectingSections[0]
          setActiveSection(topSection.id)
        }
      },
      {
        rootMargin: '-100px 0px -60% 0px', // 상단 100px, 하단 60% 마진
        threshold: [0, 0.1, 0.5, 1], // 여러 threshold로 더 정확한 감지
      },
    )

    // 각 섹션을 관찰
    const timer = setTimeout(() => {
      sections.forEach((section) => {
        const element = document.getElementById(section)
        if (element) {
          observer.observe(element)
        }
      })
    }, 200)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [pkg, schedules])

  return (
    <Flex css={NavigationCSS} align="center">
      {!showSummary ? (
        <Menu
          mode="horizontal"
          selectedKeys={[activeSection]}
          items={menuItems}
          style={{ width: '100%' }}
          onClick={(e) => {
            console.log('Menu onClick event:', e)
            handleMenuClick(e.key)
          }}
        />
      ) : (
        <div style={{ width: '100%', height: 47 }}></div>
      )}
      <Button type="primary" onClick={() => setShowSummary(!showSummary)}>
        {showSummary ? '상세보기' : '요약보기'}
      </Button>
    </Flex>
  )
}

export default PackageDetailHeader

const NavigationCSS = css`
  padding: 0 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;

  .ant-menu {
    max-width: 1000px;
    margin: 0 auto;
    border-bottom: none;
  }

  .ant-menu-item {
    font-weight: 500;
  }

  .ant-menu-item-selected {
    color: #1890ff;
    border-bottom-color: #1890ff;
  }
`
