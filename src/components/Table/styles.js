import styled from "styled-components";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";

// Paper estilizado
export const Root = styled(Paper)`
  width: 100%;
`;

// Container da tabela
export const StyledTableContainer = styled(TableContainer)`
  max-height: 440px;
  width: 100%;
  overflow-x: hidden;
`;
