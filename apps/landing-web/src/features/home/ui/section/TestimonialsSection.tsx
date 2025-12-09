"use client";

import React from "react";
import { Container, Grid } from "@mui/material";
import { motion } from "framer-motion";

import TestimonialsList from "@/features/home/ui/components/list/TestimonialsList";
import TestimonialsAside from "@/features/home/ui/components/TestimonialsAside";
import {
  containerVariants,
  cardVariants,
  textVariants,
} from "@/features/home/ui/components/style/animations";

const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      style={{ scrollMarginTop: "80px" }}
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid
          container
          spacing={4}
          alignItems="center"
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left: testimonials list */}
          <TestimonialsList
            containerVariants={containerVariants}
            cardVariants={cardVariants}
          />

          {/* Right: heading, copy, button */}
          <Grid
            size={{ xs: 12, md: 5 }}
            container
            direction="column"
            justifyContent="center"
            component={motion.div}
            variants={textVariants}
          >
            <TestimonialsAside variants={textVariants} />
          </Grid>
        </Grid>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
