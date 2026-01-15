import React, { useMemo } from "react";
import { Card, CardContent, Stack, Typography } from "@mui/material";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { alpha, useTheme } from "@mui/material/styles";
import { clamp01, percent } from "../../model/patientAnalytics.utils";

type Props = {
  probability?: number;
  label?: string;
  updatedAt?: string;
};

const RiskDonut: React.FC<Props> = ({ probability = 0, label, updatedAt }) => {
  const theme = useTheme();

  const p = clamp01(probability);
  const data = useMemo(
    () => [
      { name: "Risk", value: p },
      { name: "Remaining", value: 1 - p },
    ],
    [p]
  );

  return (
    <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid", borderColor: "divider" }}>
      <CardContent sx={{ p: 2.25 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Stack spacing={0.5}>
            <Typography fontWeight={900}>Risk Snapshot</Typography>
            <Typography variant="body2" color="text.secondary">
              {label ?? "—"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {updatedAt ? `Updated: ${new Date(updatedAt).toLocaleString()}` : ""}
            </Typography>
          </Stack>

          <Typography fontWeight={950} sx={{ fontSize: 20 }}>
            {percent(p)}
          </Typography>
        </Stack>

        <div style={{ width: "100%", height: 220 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                innerRadius={58}
                outerRadius={82}
                paddingAngle={2}
                dataKey="value"
                stroke="transparent"
              >
                <Cell fill={theme.palette.primary.main} />
                <Cell fill={alpha(theme.palette.text.primary, 0.10)} />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default RiskDonut;
