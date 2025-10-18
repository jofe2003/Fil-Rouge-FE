import styled from 'styled-components';

export const HeaderContainer = styled.header`
  height: 70px;
  background-color: #3105B4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  color: white;
  position: sticky; /* mantém no topo */
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  img {
    height: 40px;
  }

  h1 {
    font-size: 20px;
    margin: 0;
    color: white;
  }
`;

export const Nav = styled.nav`
  display: flex;
  gap: 20px;

  a {
    color: #ffffffcc;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;

    &:hover {
      color: white;
    }
  }
`;
