import { Flex, colors, Text } from 'tosslib';

import { failedLoaderStyle } from './FailedLoader.styles';

export default function FailedLoader() {
  return (
    <Flex justifyContent="center" alignItems="center" css={failedLoaderStyle}>
      <Text color={colors.grey600} fontSize={15}>
        상품 목록을 불러오는데 실패했습니다
      </Text>
    </Flex>
  );
}
