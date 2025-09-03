import { css } from '@emotion/react'
import { Flex, Typography, Spin, Divider, Select, InputNumber } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { fetchGetProduct } from '@/lib/product'
import { useState } from 'react'
import { FormInstance } from 'antd/lib'
import { THEME } from '@/styles/colors'
import { useEffect } from 'react'

const { Text } = Typography

interface Props {
  productId: number
  form: FormInstance
}

const CurationPriceTableFormModalProduct = ({ productId, form }: Props) => {
  const [amountType, setAmountType] = useState<'PARTIAL' | 'TOTAL'>('PARTIAL')
  const [selectedOptionId, setSelectedOptionId] = useState<string>('')
  const [selectedAmount, setSelectedAmount] = useState<number>(1)
  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-product', productId],
    queryFn: () => fetchGetProduct({ productId }),
    enabled: !!productId,
  })

  const product = data?.product

  // 선택된 옵션의 가격 정보 계산
  const selectedOption = product?.productOptions?.find(
    (option) => option.id === Number(selectedOptionId),
  )
  const depositPrice = selectedOption?.prices?.find(
    (price) =>
      price.chargeType === 'DEPOSIT' &&
      price.money?.currencyCode === 'KRW' &&
      price.amountType === amountType,
  )
  const balancePrice = selectedOption?.prices?.find(
    (price) =>
      price.chargeType === 'BALANCE' &&
      price.money?.currencyCode === 'PHP' &&
      price.amountType === amountType,
  )

  // 가격 계산 함수
  const calculatePrices = (
    optionId: string,
    amount: number,
    amountType: 'PARTIAL' | 'TOTAL',
  ) => {
    const option = product?.productOptions?.find(
      (opt) => opt.id === Number(optionId),
    )
    const deposit = option?.prices?.find(
      (price) =>
        price.chargeType === 'DEPOSIT' &&
        price.money?.currencyCode === 'KRW' &&
        price.amountType === amountType,
    )
    const balance = option?.prices?.find(
      (price) =>
        price.chargeType === 'BALANCE' &&
        price.money?.currencyCode === 'PHP' &&
        price.amountType === amountType,
    )
    console.log({ option })

    return {
      deposit: deposit ? deposit.money?.amount * amount : 0,
      balance: balance ? balance.money?.amount * amount : 0,
      optionTitle:
        option?.title + (option.subTitle ? ` (${option.subTitle})` : ''),
    }
  }

  const handleAmountTypeChange = (value: 'PARTIAL' | 'TOTAL') => {
    setAmountType(value)
    if (selectedOptionId) {
      const prices = calculatePrices(selectedOptionId, selectedAmount, value)
      form.setFieldsValue({
        deposit: prices.deposit,
        balance: prices.balance,
      })
    }
  }

  // 옵션 선택 핸들러
  const handleOptionChange = (optionId: string) => {
    setSelectedOptionId(optionId)
    const prices = calculatePrices(optionId, selectedAmount, amountType)

    form.setFieldsValue({
      deposit: prices.deposit,
      balance: prices.balance,
      description: prices.optionTitle || '',
    })
  }

  // 수량 변경 핸들러
  const handleAmountChange = (amount: number) => {
    setSelectedAmount(amount)
    if (selectedOptionId) {
      const prices = calculatePrices(selectedOptionId, amount, amountType)
      form.setFieldsValue({
        amount,
        deposit: prices.deposit,
        balance: prices.balance,
      })
    }
  }

  useEffect(() => {
    if (!productId) return

    // productId가 바뀔 때 상태 초기화
    setSelectedOptionId('')
    setSelectedAmount(1)
    setAmountType('PARTIAL')

    // 폼 값 초기화
    form.setFieldsValue({
      title: product?.name,
      description: product?.description || '',
      productId: product?.id,
      amount: 1,
      deposit: 0,
      balance: 0,
    })
  }, [productId, product, form])

  if (isLoading)
    return (
      <Flex css={WrapperCSS} justify="center" align="center">
        <Spin />
      </Flex>
    )
  if (isError) return <div>상품 정보를 불러올 수 없습니다.</div>
  if (!productId) return

  return (
    <Flex css={WrapperCSS} vertical gap={12}>
      <Text strong style={{ fontSize: 16, color: '#059669' }}>
        📦 상품 정보
      </Text>

      <Divider style={{ margin: '8px 0' }} />

      <Flex vertical gap={8}>
        <Flex justify="space-between" align="center">
          <Text style={{ fontWeight: 500 }}>상품명:</Text>
          <Text>{product?.name || '상품명 없음'}</Text>
        </Flex>

        <Flex justify="space-between" align="center">
          <Text style={{ fontWeight: 500 }}>상품 코드:</Text>
          <Text>{product?.code || '코드 없음'}</Text>
        </Flex>

        <Divider style={{ margin: '12px 0' }} />

        <Flex vertical gap={12}>
          <Text style={{ fontWeight: 500 }}>금액 유형:</Text>
          <Select
            placeholder="금액 유형을 선택하세요"
            value={amountType}
            onChange={handleAmountTypeChange}
            style={{ width: '100%' }}
          >
            <Select.Option value="PARTIAL">예약금 + 잔금</Select.Option>
            <Select.Option value="TOTAL">전액결제</Select.Option>
          </Select>

          <Text style={{ fontWeight: 500 }}>옵션 선택:</Text>
          <Select
            placeholder="옵션을 선택하세요"
            value={selectedOptionId}
            onChange={handleOptionChange}
            style={{ width: '100%' }}
          >
            {product?.productOptions?.map((option) => (
              <Select.Option key={option.id} value={option.id}>
                {option.title +
                  (option.subTitle ? ` (${option.subTitle})` : '')}
              </Select.Option>
            ))}
          </Select>

          <Flex vertical gap={8}>
            <Text style={{ fontWeight: 500 }}>수량:</Text>
            <InputNumber
              min={1}
              value={selectedAmount}
              onChange={handleAmountChange}
              style={{ width: '100%' }}
              placeholder="수량을 입력하세요"
            />
          </Flex>

          {selectedOption && (
            <Flex vertical gap={8}>
              <Text style={{ fontWeight: 500 }}>선택된 옵션 정보:</Text>
              <Flex
                vertical
                gap={4}
                style={{ padding: 8, background: '#f5f5f5', borderRadius: 4 }}
              >
                <Text>옵션명: {selectedOption.title}</Text>
                {depositPrice && (
                  <Text>
                    예약금 (KRW): ₩{depositPrice.money?.amount.toLocaleString()}
                  </Text>
                )}
                {balancePrice && (
                  <Text>
                    잔금 (PHP): ₱{balancePrice.money?.amount.toLocaleString()}
                  </Text>
                )}
              </Flex>
            </Flex>
          )}
        </Flex>
      </Flex>
    </Flex>
  )
}

export default CurationPriceTableFormModalProduct

const WrapperCSS = css`
  padding: 24px;
  background-color: ${THEME.curation.background};
  border: 1px solid ${THEME.curation.border};
  border-radius: 8px;
  margin-bottom: 16px;
`
