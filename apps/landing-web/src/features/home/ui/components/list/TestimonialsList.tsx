"use client";

import React from "react";
import { Grid } from "@mui/material";
import { motion, type Variants } from "framer-motion";
import TestimonialCard from "../card/TestimonialCard";
import { testimonials } from "@/features/home/model/data";

interface Props {
  containerVariants: Variants;
  cardVariants: Variants;
}

const TestimonialsList: React.FC<Props> = ({
  containerVariants,
  cardVariants,
}) => {
  const total = testimonials.length;

  return (
    <Grid
      size={{ xs: 12, md: 7 }}
      container
      direction="column"
      component={motion.div}
      variants={containerVariants}
      sx={{transform: "translateX(-3.5rem)"}}
    >
      {testimonials.map((t, index) => (
        <Grid
          size={{ xs: 12 }}
          key={t.name}
          component={motion.div}
          variants={cardVariants}
        >
          <TestimonialCard
            testimonial={t}
            highlighted={index === 1}
            index={index}
            total={total}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default TestimonialsList;
