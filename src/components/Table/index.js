import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';

import { StyledTableContainer } from "./styles";
import { useEffect, useState } from 'react';

const columns = [
  { id: "jour", label: "Jour", minWidth: 70 },
  { id: "salle_name", label: "Salle", minWidth: 20 },
  {
    id: "commence_dans",
    label: "Commence Dans",
    minWidth: 70,
    align: "right",
  },
  {
    id: "fini_dans",
    label: "Fini Dans",
    minWidth: 70,
    align: "right",
  },
  {
    id: "chirurgien_name",
    label: "Chirurgien",
    minWidth: 70,
    align: "right",
  },
];

function formatTime(datetimeStr) {
  const date = new Date(datetimeStr);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}h${minutes}min`;
}

function createRow(data) {
  return {
    jour: data.jour,
    salle_name: data.salle_name,
    salle_id: data.salle_id,
    commence_dans: formatTime(data.start),
    fini_dans: formatTime(data.end),
    chirurgien_name: data.chirurgien_name,
    chirurgien_id: data.chirurgien_id,
    start: data.start,
    end: data.end,
    title: data.chirurgien_name + ' (' + data.salle_name + ')',
    urgence: data.urgence
  };
}

export const StickyHeadTable = ({ data, setEstimationsSelected }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rows, setRows] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  useEffect(() => {
    if (data && data.length > 0) {
      const currentData = data.map((element) => createRow(element));
      setRows(currentData);
    }
  }, [data]);

  return (
    <>
      <StyledTableContainer>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth, backgroundColor: '#3105B4', color: 'white', fontWeight: 'bold' }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, idx) => (
                <TableRow 
                  hover 
                  role="checkbox" 
                  tabIndex={-1} 
                  key={idx} 
                  onClick={() => 
                  {
                    setSelectedRow(idx);
                    setEstimationsSelected(row);
                  }}
                  style={{ backgroundColor: selectedRow === idx ? '#e0f7fa' : idx % 2 === 0 ? 'transparent' : '#F8F8F8', // muda cor da linha
                    cursor: 'pointer'}}
                >
                  {columns.map((column) => {
                    const value = row[column.id];
                    return (
                      <TableCell key={column.id} align={column.align}>
                        {column.format && typeof value === "number"
                          ? column.format(value)
                          : value}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 15]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      </>
  );
}
