import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export const BookCard = ({ book, viewMode }) => {
  const isGrid = viewMode === "Grid";

  if (!book) return null;

  return (
    <Card
      sx={{
        height: "100%",
        transition: "0.3s",
        "&:hover": { boxShadow: 6 },
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          flexDirection: isGrid ? "column" : "row",
          justifyContent: "space-between",
          alignItems: "center",
          textAlign: isGrid ? "center" : "left",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            {book.title}
          </Typography>
          <Typography color="text.secondary" variant="body2">
            by {book.author}
          </Typography>
        </Box>
        <Typography variant="h6" color="primary">
          {book.price ? book.price.toFixed(2) : "0.00"}
        </Typography>
      </CardContent>
    </Card>
  );
};
