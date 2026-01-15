import React from "react";
import { Box, Typography } from "@mui/material";

const Footer: React.FC = () => (
  <Box
    component="footer"
    sx={{
      mt: "auto",
      px: 2,
      py: 1.5,
      borderTop: (theme) => `1px solid ${theme.palette.divider}`,
      bgcolor: "background.paper",
      textAlign: "center",
    }}
  >
    <Typography
      variant="caption"
      color="text.secondary"
      sx={{ fontSize: "0.75rem" }}
    >
      © {new Date().getFullYear()} TabebAI. All rights reserved.
    </Typography>
  </Box>
);

export default Footer;
