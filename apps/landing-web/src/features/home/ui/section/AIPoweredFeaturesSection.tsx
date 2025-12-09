"use client";

import React from "react";
import { Box, Grid, Typography, styled } from "@mui/material";
import { motion, type Variants } from "framer-motion";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

/**
 * Styled components
 */
const Section = styled(motion.section)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  padding: theme.spacing(10, 3),
  scrollMarginTop: 80,
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(12, 6),
  },
}));

const FeatureRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(2),
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  flexShrink: 0,
  width: 48,
  height: 48,
  borderRadius: 8,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

/**
 * Animation variants
 */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/**
 * Content model
 */
type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    title: "Smart symptom checker",
    description:
      "Describe how you feel and let our AI highlight possible causes and risk levels.",
    icon: <CheckCircleIcon />,
  },
  {
    title: "Personalized recommendations",
    description:
      "Get next steps tailored to your profile, history, and current condition.",
    icon: <ThumbUpAltOutlinedIcon />,
  },
  {
    title: "Specialist matching",
    description:
      "Quickly find the right type of doctor or specialist for your situation.",
    icon: <ForumOutlinedIcon />,
  },
  {
    title: "24/7 access",
    description:
      "Use the assistant anytime, from anywhere—no waiting rooms, no delays.",
    icon: <AccessTimeOutlinedIcon />,
  },
];

const AIPoweredFeatures: React.FC = () => {
  return (
    <Section
      id="features"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Grid container spacing={4} alignItems="flex-start">
        {/* Title Column */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>
            Feature benefits
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Discover how our AI-driven medical assistant empowers you with
            reliable insights, instant access, and expert matches—right at your
            fingertips.
          </Typography>
        </Grid>

        {/* Features List Column */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={4}>
            {features.map((feature) => (
              <Grid key={feature.title} size={{ xs: 12, sm: 6 }}>
                <motion.div variants={itemVariants}>
                  <FeatureRow>
                    <IconWrapper>{feature.icon}</IconWrapper>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, mb: 0.5 }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </Box>
                  </FeatureRow>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Section>
  );
};

export default AIPoweredFeatures;
