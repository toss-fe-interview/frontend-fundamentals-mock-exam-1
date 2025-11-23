import { Flex, colors, Text } from 'tosslib';

import { emptyListItemStyle } from './EmptyListItem.styles';

export default function EmptyListItem() {
  return (
    <Flex justifyContent="center" alignItems="center" css={emptyListItemStyle}>
      <Text color={colors.grey600} fontSize={15}>
        상품 목록이 비어있습니다
      </Text>
    </Flex>
  );
}
