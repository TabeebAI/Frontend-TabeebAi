"use client";

import React from "react";
import { Button, Typography, styled } from "@mui/material";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const GradientButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(45deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.light} 100%)`,
  color: theme.palette.getContrastText(theme.palette.secondary.main),
  padding: theme.spacing(1, 4),
  borderRadius: (theme.shape.borderRadius as number) * 2,
  textTransform: "none",
  fontWeight: 600,
  "&:hover": {
    background: `linear-gradient(45deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.main} 100%)`,
  },
}));

interface Props {
  variants: Variants;
}

const TestimonialsAside: React.FC<Props> = ({ variants }) => {
  return (
    <>
      <Typography
        component={motion.h2}
        variant="h3"
        fontWeight={700}
        gutterBottom
        variants={variants}
      >
        What Our Customers Say
      </Typography>

      <Typography
        component={motion.p}
        variant="body1"
        color="text.secondary"
        mb={4}
        variants={variants}
      >
        Relation so in confined smallest children unpacked delicate. Why sir end
        believe uncivil respect. Always get adieus nature day course for common.
      </Typography>

      <motion.div variants={variants}>
        <GradientButton variant="contained">View More</GradientButton>
      </motion.div>
    </>
  );
};

export default TestimonialsAside;
