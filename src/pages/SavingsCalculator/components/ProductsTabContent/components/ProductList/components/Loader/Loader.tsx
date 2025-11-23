import { Flex, colors, Text } from 'tosslib';

import { loaderStyle } from './Loader.styles';

export default function Loader() {
  return (
    <Flex justifyContent="center" alignItems="center" css={loaderStyle}>
      <Text color={colors.grey600} fontSize={15}>
        상품 목록을 불러오는 중...
      </Text>
    </Flex>
  );
}
