"use client";

import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import ctaGif from "@/assets/videos/cta.gif";

const PATIENT_APP_BASE_URL = "http://localhost:5173";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const CTA: React.FC = () => {
  return (
    <Box
      id="cta"
      component={motion.section}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      sx={{
        scrollMarginTop: "80px",
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          py: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          bgcolor: "white",
        }}
      >
        {/* 1. GIF */}
        <Box
          component={motion.div}
          variants={textVariants}
          sx={{
            mb: 2,
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              mx: "auto",
              borderRadius: 2,
              overflow: "hidden",
              boxShadow: 3,
            }}
          >
            <Image
              src={ctaGif}
              alt="Consultation animation"
              style={{ width: "100%", height: "100px" }}
              priority
            />
          </Box>
        </Box>

        {/* 2. Heading */}
        <Typography
          component={motion.h2}
          variants={textVariants}
          variant="h3"
          fontWeight={700}
          gutterBottom
        >
          Start your consultation today
        </Typography>

        {/* 3. Subtext */}
        <Typography
          component={motion.p}
          variants={textVariants}
          variant="body1"
          color="text.secondary"
          mb={4}
        >
          Join us and experience personalized solutions tailored just for you.
        </Typography>

        {/* 4. Button */}
        <Box component={motion.div} variants={textVariants}>
          <Button
            component={Link}
            href={`${PATIENT_APP_BASE_URL}/auth/login`}
            variant="outlined"
            sx={{
              borderRadius: "999px",
              borderColor: "secondary.main",
              color: "secondary.main",
              px: 4,
              py: 1.2,
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                borderColor: "secondary.dark",
                color: "primary.main",
                backgroundColor: "secondary.dark",
                boxShadow: (theme) =>
                  `0 2px 8px ${theme.palette.secondary.light}`,
              },
            }}
          >
            Sign Up / Login
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default CTA;
