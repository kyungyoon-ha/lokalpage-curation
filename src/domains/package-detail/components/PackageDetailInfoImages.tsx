import { Flex, Image, Carousel } from 'antd'
import { useMediaQuery } from 'react-responsive'

interface Props {
  galleryImageUrls: string[]
}

const PackageDetailInfoImages = ({ galleryImageUrls }: Props) => {
  const displayImages = galleryImageUrls.slice(0, 5)
  const isMobile = useMediaQuery({ maxWidth: 768 })

  if (isMobile) {
    return (
      <Carousel autoplay dots style={{ width: '100%' }}>
        {displayImages.map((url) => (
          <div key={url}>
            <Image
              src={url}
              alt="gallery"
              style={{
                borderRadius: '8px',
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                maxWidth: '400px',
              }}
            />
          </div>
        ))}
      </Carousel>
    )
  }

  return (
    <Flex style={{ width: '100%' }} gap={16}>
      {displayImages.map((url) => (
        <Image
          key={url}
          src={url}
          alt="gallery"
          style={{ borderRadius: '8px' }}
        />
      ))}
    </Flex>
  )
}

export default PackageDetailInfoImages
