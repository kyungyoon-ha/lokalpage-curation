import { Flex, Spin, Typography } from 'antd'

const { Text } = Typography

const PackageDetailLoading = () => {
  return (
    <Flex
      justify="center"
      align="center"
      style={{ height: '100vh' }}
      vertical
      gap={16}
    >
      <Text>로딩중...</Text>
      <Spin />
    </Flex>
  )
}

export default PackageDetailLoading
