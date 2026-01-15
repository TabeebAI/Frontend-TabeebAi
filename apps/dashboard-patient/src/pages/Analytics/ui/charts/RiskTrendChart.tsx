import React, { useMemo } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { alpha, useTheme } from "@mui/material/styles";
import type { GraphDataResponse } from "../../model/patientAnalytics.types";
import { timeHHMM } from "../../model/patientAnalytics.utils";

type Props = { graph?: GraphDataResponse };

const RiskTrendChart: React.FC<Props> = ({ graph }) => {
  const theme = useTheme();

  const data = useMemo(() => {
    const arr = graph?.risk_series ?? [];
    return arr.map((x) => ({
      t: timeHHMM(x.time),
      p: x.probability,
      label: x.risk_label,
    }));
  }, [graph]);

  return (
    <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
      <CardContent sx={{ p: 2.25 }}>
        <Typography fontWeight={900} sx={{ mb: 1 }}>
          Risk Probability Trend
        </Typography>

        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ left: 6, right: 12, top: 10, bottom: 0 }}>
              <CartesianGrid stroke={alpha(theme.palette.text.primary, 0.08)} vertical={false} />
              <XAxis dataKey="t" tickMargin={8} />
              <YAxis tickMargin={8} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="p"
                stroke={theme.palette.primary.main}
                fill={alpha(theme.palette.primary.main, 0.25)}
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default RiskTrendChart;
