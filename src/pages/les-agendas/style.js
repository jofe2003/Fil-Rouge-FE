import styled from "styled-components";

import { Form, Select } from "antd";


export const StyledFormItem = styled(Form.Item)`
  .ant-form-item-explain {
    font-size: 12px;
    color: red;
  }
  width: 50%;
`;

export const HSpace = styled.div`
  width: 50px;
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

export const VSpace = styled.div`
  height: 10px;
`;

export const FloatingLabelContainer = styled.div`
  position: relative;
  width: 100%;
`;  

export const FloatingLabel = styled.label`
  font-size: 10px;
  color: #666;
  opacity: ${(props) => (props.visible ? 1 : 0)};
  transform: ${(props) => (props.visible ? 'translateY(0)' : 'translateY(5px)')};
  transition: all 0.2s ease-in-out;
`;

export const CalendarWrapper = styled.div`
    width: 70%;
    margin-top: 3%;
    height: ${({ view }) => (view === 'month' ? '600px' : 'auto')};
    transition: height 0.3s ease; /* opcional, dá um efeito suave */
`;