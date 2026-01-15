"use client";

import React, { useCallback } from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import heroImage from "@/assets/images/doctor-robot.png";

const PATIENT_APP_BASE_URL = "http://localhost:5173";

/**
 * Animation variants (typed)
 */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },
};

const HEADER_OFFSET = 80;

const Hero: React.FC = () => {
  const handleScrollToLearnMore = useCallback(() => {
    const targetId = "how-it-works";
    const el = document.getElementById(targetId);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = rect.top + scrollTop - HEADER_OFFSET;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  }, []);

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        scrollMarginTop: { xs: "96px", md: "120px" },
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
        px: { xs: 2, md: 6 },
        pt: { xs: 8, md: 8, lg: 8, xl: 12 },
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ width: "100%" }}
      >
        <Grid container spacing={6} alignItems="center">
          {/* Left Column - Text Content */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div variants={fadeInUp}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: {
                    xs: "2rem",
                    md: "2.5rem",
                    lg: "2.5rem",
                    xl: "3rem",
                  },
                  lineHeight: 1.2,
                  mb: 3,
                  color: "primary.dark",
                }}
              >
                Your Smart Medical Partner —
                <Box
                  component="span"
                  sx={{ color: "secondary.main", display: "block" }}
                >
                  Get AI-Driven Health Advice Instantly
                </Box>
              </Typography>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Typography
                variant="h5"
                sx={{
                  fontSize: { xs: "1.05rem", md: "1.25rem" },
                  mb: 4,
                  color: "text.secondary",
                  maxWidth: 540,
                }}
              >
                Fast. Private. Personalized consultations backed by medical
                intelligence.
              </Typography>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                {/* Next.js route to /login */}
                <Button
                  component={Link}
                  href={`${PATIENT_APP_BASE_URL}/auth/register`}
                  variant="contained"
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: "50px",
                    textTransform: "none",
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "primary.main",
                    backgroundColor: "secondary.main",
                    "&:hover": {
                      backgroundColor: "secondary.dark",
                      color: "primary.main",
                      boxShadow: (theme) =>
                        `0 8px 24px ${theme.palette.secondary.light}`,
                    },
                  }}
                >
                  Get Started
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleScrollToLearnMore}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: "50px",
                    textTransform: "none",
                    fontSize: "1.05rem",
                    fontWeight: 500,
                    borderColor: "secondary.main",
                    color: "secondary.main",
                    "&:hover": {
                      borderColor: "secondary.dark",
                      color: "secondary.dark",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Column - Image */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div variants={imageVariants}>
              <Box
                sx={{
                  maxWidth: 650,
                  width: "100%",
                  position: "relative",
                }}
              >
                <Image
                  src={heroImage}
                  alt="AI-powered medical assistant illustration"
                  priority
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                  }}
                  sizes="(min-width: 1200px) 50vw, 100vw"
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </motion.div>
    </Box>
  );
};

export default Hero;
