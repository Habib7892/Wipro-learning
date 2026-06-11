import React, { useState } from "react";
import {
  Container,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
} from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import SearchIcon from "@mui/icons-material/Search";
import bookData from "../data/books.json";
import { BookCard } from "./BookCard";

export const BookList = () => {
  const [viewMode, setViewMode] = useState("Grid");

  const [searchTerm, setSearchTerm] = useState("");

  const handleViewChange = (event, nextView) => {
    if (nextView !== null) setViewMode(nextView);
  };

  const filteredBooks = bookData.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 4,
          alignItems: "center",
        }}
      >
        <Typography variant="h4" fontWeight="800">
          Book Collection
        </Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            size="small"
            placeholder="Search title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ width: 250 }}
          />

          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={handleViewChange}
            color="primary"
          >
            <ToggleButton value="Grid">
              <GridViewIcon sx={{ mr: 1 }} /> Grid
            </ToggleButton>
            <ToggleButton value="List">
              <ViewListIcon sx={{ mr: 1 }} /> List
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {viewMode === "Grid" ? (
        <Grid container spacing={3}>
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <Grid item key={book.id} xs={12} sm={6} md={4}>
                <BookCard book={book} viewMode={viewMode} />
              </Grid>
            ))
          ) : (
            <Typography sx={{ p: 3 }}>
              No books found matching your search.
            </Typography>
          )}
        </Grid>
      ) : (
        <TableContainer component={Paper} elevation={3}>
          <Table aria-label="book table">
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Book Title</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Author</TableCell>
                <TableCell sx={{ fontWeight: "bold" }} align="right">
                  Price
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  <TableRow
                    key={book.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell
                      component="th"
                      scope="row"
                      sx={{ fontWeight: "600" }}
                    >
                      {book.title}
                    </TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell
                      align="right"
                      sx={{ color: "primary.main", fontWeight: "bold" }}
                    >
                      ${book.price.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No books found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};
