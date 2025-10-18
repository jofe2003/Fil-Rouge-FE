import styled from "styled-components";

export const Container = styled.div`
  height: 100%; 
  width: 50%;
  display: flex;
`;

export const FormContainer = styled.div`
  margin-left: 6%;
  margin-right: 6%;
  width: 88%;
  height: 100%;
`;

export const VSpace = styled.div`
  height: 1px;
`;

export const PrimaryButton = styled.button`
  height: 45px;
  font-size: 18px;
  font-weight: 600;
  background-color: #6734ff;
  color: white;
  border: none;
  border-radius: 8px;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
`;