import styled from 'styled-components';
import { DatePicker } from 'antd';

export const UnderlineDatePicker = styled(DatePicker)`
  width: 100%;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  border-bottom: 1px solid #999898 !important;

  &:focus,
  &.ant-picker-focused {
    border-bottom: 2px solid black !important;
    box-shadow: none !important;
  }

  &.ant-picker-status-error {
    border-bottom: 1px solid red !important;
  }
`;
