import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  IconButton,
  Chip,
  Collapse,
  Tooltip,
  Divider,
} from '@mui/material';
import ReportRoundedIcon from '@mui/icons-material/ReportRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';

type Action = { label: string; onClick: () => void; variant?: 'contained' | 'outlined' | 'text' };

type Props = {
  title?: string;
  message?: string;
  errorCode?: string | number;
  details?: unknown;
  onRetry?: () => void;
  primaryAction?: Action;
  secondaryAction?: Action;
  icon?: React.ReactNode;
  compact?: boolean;
  fullHeight?: boolean;
  className?: string;
};

export default function ErrorState({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  errorCode,
  details,
  onRetry,
  primaryAction,
  secondaryAction,
  icon,
  compact,
  fullHeight,
  className,
}: Props) {
  const [open, setOpen] = useState(false);

  const prettyDetails = useMemo(() => {
    if (!details) return '';
    if (details instanceof Error) return details.stack || details.message;
    if (typeof details === 'string') return details;
    try {
      return JSON.stringify(details, null, 2);
    } catch {
      return String(details);
    }
  }, [details]);

  const hasDetails = Boolean(prettyDetails);

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(
        [
          title,
          message,
          errorCode ? `Error Code: ${errorCode}` : null,
          hasDetails ? '\nDetails:\n' + prettyDetails : null,
        ]
          .filter(Boolean)
          .join('\n')
      );
    } catch {
      // لا شيء
    }
  };

  const Icon = (
    <Box
      sx={{
        width: compact ? 56 : 72,
        height: compact ? 56 : 72,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background:
          'radial-gradient(120% 120% at 20% 20%, rgba(239,68,68,.15) 0%, rgba(239,68,68,.06) 60%, transparent 100%)',
        color: 'error.main',
        border: (t) => `1px solid ${t.palette.error.light}40`,
        boxShadow: (t) => `0 10px 30px ${t.palette.error.main}1a`,
      }}
    >
      {icon ?? <ReportRoundedIcon fontSize={compact ? 'medium' : 'large'} />}
    </Box>
  );

  const Content = (
    <Stack spacing={compact ? 1 : 1.5} alignItems="center" sx={{ textAlign: 'center' }}>
      {Icon}

      <Stack spacing={0.5}>
        <Typography variant={compact ? 'h6' : 'h5'} fontWeight={700}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
      </Stack>

      {(errorCode || onRetry || primaryAction || secondaryAction || hasDetails) && (
        <Stack spacing={1.25} alignItems="center" sx={{ width: '100%' }}>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            justifyContent="center"
            flexWrap="wrap"
          >
            {errorCode && (
              <Chip color="error" variant="outlined" size="small" label={`Error: ${errorCode}`} />
            )}
            {onRetry && (
              <Button
                onClick={onRetry}
                startIcon={<RefreshRoundedIcon />}
                variant="contained"
                color="error"
                sx={{ borderRadius: 2 }}
              >
                Try again
              </Button>
            )}
            {primaryAction && (
              <Button
                onClick={primaryAction.onClick}
                variant={primaryAction.variant ?? 'outlined'}
                sx={{ borderRadius: 2 }}
              >
                {primaryAction.label}
              </Button>
            )}
            {secondaryAction && (
              <Button
                onClick={secondaryAction.onClick}
                variant={secondaryAction.variant ?? 'text'}
                sx={{ borderRadius: 2 }}
              >
                {secondaryAction.label}
              </Button>
            )}
          </Stack>

          {hasDetails && (
            <Card
              variant="outlined"
              sx={{
                width: '100%',
                maxWidth: 760,
                borderRadius: 3,
                overflow: 'hidden',
                borderColor: (t) => `${t.palette.error.light}50`,
                background: (t) =>
                  `linear-gradient(180deg, ${t.palette.background.paper} 0%, ${t.palette.error.light}0A 100%)`,
              }}
            >
              <CardContent sx={{ p: 1.25 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="subtitle2" sx={{ px: 1.25, py: 0.5 }}>
                    Technical details
                  </Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <Tooltip title="Copy details">
                      <IconButton size="small" onClick={copyDetails}>
                        <ContentCopyRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={open ? 'Hide' : 'Show'}>
                      <IconButton size="small" onClick={() => setOpen((s) => !s)}>
                        <KeyboardArrowDownRoundedIcon
                          sx={{
                            transition: 'transform .2s ease',
                            transform: `rotate(${open ? 180 : 0}deg)`,
                          }}
                        />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>

                <Collapse in={open} unmountOnExit>
                  <Divider sx={{ my: 1 }} />
                  <Box
                    component="pre"
                    sx={{
                      m: 0,
                      p: 1.25,
                      maxHeight: 280,
                      overflow: 'auto',
                      fontSize: 12.5,
                      lineHeight: 1.5,
                      borderRadius: 2,
                      backgroundColor: (t) => t.palette.error.light + '12',
                    }}
                  >
                    {prettyDetails}
                  </Box>
                </Collapse>
              </CardContent>
            </Card>
          )}
        </Stack>
      )}
    </Stack>
  );

  return (
    <Box
      className={className}
      sx={{
        display: 'grid',
        placeItems: 'center',
        minHeight: fullHeight ? '60vh' : 'auto',
        px: 2,
        py: compact ? 2 : 4,
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: compact ? 560 : 720,
          borderRadius: 4,
          border: (t) => `1px solid ${t.palette.divider}`,
          background: (t) =>
            `radial-gradient(120% 140% at 10% 0%, ${t.palette.error.light}10 0%, transparent 45%),
             linear-gradient(180deg, ${t.palette.background.paper} 0%, ${t.palette.background.default} 100%)`,
          boxShadow: (t) => `0 20px 60px ${t.palette.error.main}14`,
        }}
      >
        <CardContent sx={{ p: compact ? 3 : 4 }}>{Content}</CardContent>
      </Card>
    </Box>
  );
}
