import React, { useState } from 'react'
import { Form, Input, Card, Typography, Tabs } from 'antd'
import ReactMarkdown from 'react-markdown'

const { Title } = Typography
const { TabPane } = Tabs

const PackageFormBasicMdReason: React.FC = () => {
  const [activeTab, setActiveTab] = useState('edit')

  return (
    <Card style={{ marginBottom: 24 }}>
      <Title level={4}>추천 포인트</Title>
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="편집" key="edit">
          <Form.Item
            name="recommendReason"
            label="추천 포인트 (설명/MD 추천 이유 통합)"
            rules={[{ required: true, message: '추천 포인트를 입력하세요.' }]}
          >
            <Input.TextArea
              rows={6}
              placeholder="마크다운 문법을 사용할 수 있습니다.

예시:
- **굵은 글씨**
- *기울임체*
- [링크](https://example.com)
- `코드`
- # 제목
- ## 부제목"
            />
          </Form.Item>
        </TabPane>
        <TabPane tab="미리보기" key="preview">
          <div
            style={{
              padding: '16px',
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              minHeight: '120px',
              backgroundColor: '#fafafa',
              lineHeight: '1.6',
            }}
          >
            <Form.Item noStyle shouldUpdate>
              {({ getFieldValue }) => {
                const content = getFieldValue('recommendReason') || ''
                return content ? (
                  <div
                    style={{
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: '14px',
                    }}
                  >
                    <style
                      dangerouslySetInnerHTML={{
                        __html: `
                        .markdown-preview ul, .markdown-preview ol { padding-left: 20px; margin: 8px 0; }
                        .markdown-preview ul ul, .markdown-preview ol ol, .markdown-preview ul ol, .markdown-preview ol ul { padding-left: 20px; margin: 4px 0; }
                        .markdown-preview li { margin: 4px 0; }
                        .markdown-preview h1, .markdown-preview h2, .markdown-preview h3, .markdown-preview h4, .markdown-preview h5, .markdown-preview h6 { margin: 16px 0 8px 0; }
                        .markdown-preview p { margin: 8px 0; }
                      `,
                      }}
                    />
                    <div className="markdown-preview">
                      <ReactMarkdown>{content}</ReactMarkdown>
                    </div>
                  </div>
                ) : (
                  <span style={{ color: '#999' }}>
                    내용을 입력하면 여기에 미리보기가 표시됩니다.
                  </span>
                )
              }}
            </Form.Item>
          </div>
        </TabPane>
      </Tabs>
    </Card>
  )
}

export default PackageFormBasicMdReason
