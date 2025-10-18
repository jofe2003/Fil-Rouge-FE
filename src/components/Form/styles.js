import styled from 'styled-components';
import { Form, Input, Select, Button } from 'antd';

export const StyledFormItem = styled(Form.Item)`
  .ant-form-item-explain {
    font-size: 12px;
    color: red;
  }
  width: 50%;
`;

export const HSpace = styled.div`
  width: 30px;
`;

export const VSpace = styled.div`
  height: 10px;
`;

export const UnderlineInput = styled(Input)`
  border: none !important;                       /* remove borda completa */
  border-radius: 0 !important;
  box-shadow: none !important;
  border-bottom: 1px solid #999898 !important;   /* linha cinza padrão */

  &:focus {
    border-bottom: 2px solid black !important;   /* linha preta ao focar */
    box-shadow: none !important;
  }

  /* quando o Form.Item estiver com erro */
  &.ant-input-status-error {
    border: none !important;
    border-bottom: 1px solid red !important;     /* linha vermelha */
    box-shadow: none !important;
  }

  /* remove outline do navegador */
  &:focus-visible {
    outline: none;
  }
`;

export const UnderlineSelect = styled(Select)`
&.ant-select {
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }

  .ant-select-selector {
    border: none !important;
    border-bottom: 1px solid #999898 !important; /* linha cinza padrão */
    border-radius: 0 !important;
    box-shadow: none !important;
    padding: 4px 11px !important; /* mantém padding interno do Select */

    &:focus,

    &.ant-select-focused {
      border-bottom: 2px solid black !important; /* linha preta ao focar */
      box-shadow: none !important;
    }
  }

  &.ant-select-status-error .ant-select-selector {
    border-bottom: 1px solid red !important; /* linha vermelha em erro */
    box-shadow: none !important;
  }
`;


