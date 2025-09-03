import { Card, Typography } from 'antd'
import ReactMarkdown from 'react-markdown'

const { Title } = Typography

interface Props {
  recommendReason: string
}

const PackageDetailRecommendReason = ({ recommendReason }: Props) => {
  return (
    <Card
      bordered
      style={{
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        width: '100%',
      }}
    >
      <Title level={4} underline>
        ✅ 이런 분께 추천해요
      </Title>
      <div
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: '14px',
          lineHeight: '1.6',
        }}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .markdown-content ul, .markdown-content ol { padding-left: 20px; margin: 8px 0; }
              .markdown-content ul ul, .markdown-content ol ol, .markdown-content ul ol, .markdown-content ol ul { padding-left: 20px; margin: 4px 0; }
              .markdown-content li { margin: 4px 0; }
              .markdown-content h1, .markdown-content h2, .markdown-content h3, .markdown-content h4, .markdown-content h5, .markdown-content h6 { margin: 16px 0 8px 0; }
              .markdown-content p { margin: 8px 0; }
              .markdown-content strong { font-weight: 600; }
              .markdown-content em { font-style: italic; }
              .markdown-content code { background: #f5f5f5; padding: 2px 4px; border-radius: 3px; font-family: 'Monaco', 'Menlo', monospace; }
            `,
          }}
        />
        <div className="markdown-content">
          <ReactMarkdown>{recommendReason}</ReactMarkdown>
        </div>
      </div>
    </Card>
  )
}

export default PackageDetailRecommendReason
