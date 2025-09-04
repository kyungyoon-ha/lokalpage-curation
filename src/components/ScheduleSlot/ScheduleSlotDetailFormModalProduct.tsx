import { Button, Flex, Modal, Select } from 'antd'
import { useState } from 'react'
import productItinerary from '@/data/productItinerary'
import { css } from '@emotion/react'
import { useQuery } from '@tanstack/react-query'
import { fetchListSimpleProduct } from '@/lib/product'

interface Props {
  onProductSelect?: (productData: {
    productId: string
    title: string
    description: string
    startTime: string
    duration: number
    type: string
  }) => void
}

const ScheduleSlotDetailFormModalProduct = ({ onProductSelect }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  )

  // const { listProductsQuery } = useListProducts({
  //   productIds: [],
  // })

  const { data } = useQuery({
    queryKey: ['list-simple-products'],
    queryFn: () => fetchListSimpleProduct({ productIds: [] }),
  })

  const allProducts = data?.products || []

  const selectedProductItinerary = selectedProductId
    ? productItinerary[selectedProductId]
    : null

  return (
    <>
      <Button onClick={() => setIsModalOpen(true)}>상품 선택</Button>
      <Modal
        title="상품 선택"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={
          <Button
            type="primary"
            onClick={() => {
              if (selectedProductId && onProductSelect) {
                const selectedProduct = allProducts.find(
                  (p) => p.id === selectedProductId,
                )
                const selectedItinerary = productItinerary[selectedProductId]

                if (selectedProduct && selectedItinerary) {
                  onProductSelect({
                    productId: selectedProduct.id.toString(),
                    title: selectedProduct.title,
                    description: selectedProduct.description,
                    startTime: selectedItinerary.startTime,
                    duration: selectedItinerary.duration,
                    type: '투어',
                  })
                }
              }
              setIsModalOpen(false)
              setSelectedProductId(null)
            }}
          >
            선택하기
          </Button>
        }
      >
        <Select
          style={{ width: '100%' }}
          options={allProducts.map((product) => ({
            label: product.title,
            value: product.id,
          }))}
          onChange={(value) => setSelectedProductId(value)}
          value={selectedProductId}
        />

        {selectedProductItinerary && (
          <>
            <Flex gap={16} style={{ marginBottom: 16, marginTop: 16 }}>
              <div style={{ width: '100%' }}>
                <span style={{ fontWeight: 'bold' }}>시작시간: </span>
                <span>{selectedProductItinerary.startTime}</span>
              </div>
              <div style={{ width: '100%' }}>
                <span style={{ fontWeight: 'bold' }}>소요시간: </span>
                <span>{selectedProductItinerary.duration}시간</span>
              </div>
            </Flex>

            <div css={ItineraryCSS}>
              <ul>
                {selectedProductItinerary.itinerary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

export default ScheduleSlotDetailFormModalProduct

const ItineraryCSS = css`
  margin-top: 16px;
  padding: 16px 32px;
  background-color: #f5f5f5;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
`
