import styled, { createGlobalStyle } from 'styled-components';
import { Button } from 'antd';

export const GlobalTextStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');

  body {
    font-family: 'Inter', sans-serif;
  }
`;

export const Title1 = styled.h1`
  font-family: 'Inter', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #000000ff;
`;
export const Title2 = styled.h2`
  font-family: 'Inter', sans-serif;
  font-size: 1.5rem;
  font-weight: 500;
  color: #000000ff;
`;

export const Text = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  color: #000000ff;
`;

export const GlobalContainerStyle = createGlobalStyle`
  body {
    overflow-y: scroll;
  }
`;

export const ButtonSecundary = styled(Button)`
  justify-content: center;
  align-items: center;
  display: flex;
  width: 100%;
  height: 45px;
  font-size: 18px;
  font-weight: 600;
  background-color: #6734FF;
  `;