import { HeaderContainer, LogoContainer, Nav } from "./styles";
import { Link } from 'react-router-dom'; 
import logo from '../../assets/logo.svg';   // ajuste o caminho

export const Header = () => {
  return (
    <HeaderContainer>
      <LogoContainer>
        <img src={logo} alt="Logo" />
        <h1>Meu Site</h1>
      </LogoContainer>

      <Nav>
        <Link to="/">Home</Link>
        <Link to="/mon-agenda">Mon Agenda</Link>
        <Link to="/les-agendas">Les Agendas</Link>
      </Nav>
    </HeaderContainer>
  );
};