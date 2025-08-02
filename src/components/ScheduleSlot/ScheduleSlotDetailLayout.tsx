import React from 'react'
import { css } from '@emotion/react'

interface Props {
  days: { day: number }[]
  children: React.ReactNode
}

const ScheduleSlotDetailLayout = ({ days, children }: Props) => {
  return (
    <div css={WrapperCSS}>
      <div css={HeaderCSS}>
        <div css={TimeHeaderCSS}>시간</div>
        {days.map(({ day }) => (
          <div key={day} css={DayHeaderCSS}>
            DAY{day}
          </div>
        ))}
      </div>
      {children}
    </div>
  )
}

export default ScheduleSlotDetailLayout

const WrapperCSS = css`
  margin: 16px 0;
  min-width: 800px;
  overflow-x: auto;
`

const HeaderCSS = css`
  display: flex;
  border-bottom: 1px solid #eee;
  font-weight: 500;
`

const TimeHeaderCSS = css`
  width: 60px;
  text-align: center;
  background: #fafafa;
`

const DayHeaderCSS = css`
  flex: 1;
  text-align: center;
  background: #fafafa;
  border-left: 2px dotted #e0e0e0;
  font-weight: 600;
`
