import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';

import type { BoardNotice } from '../useBoardNotices';

interface BoardNoticesProps {
  notices: BoardNotice[];
}

export function BoardNotices({ notices }: BoardNoticesProps) {
  return (
    <>
      {notices.map(notice => (
        <MessageBox
          key={notice.key}
          tone={notice.tone}
          title={notice.title}
          number={notice.number}
          text={notice.text}
        >
          <NestledButton
            label={notice.actionLabel}
            variant={notice.actionVariant}
            size="medium"
            onPress={notice.onPress}
          />
        </MessageBox>
      ))}
    </>
  );
}
