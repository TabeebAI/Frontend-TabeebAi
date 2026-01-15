// src/components/ui/Loader.tsx
import { useMemo } from 'react';
import {
  Backdrop,
  Box,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';

type LoaderVariant = 'spinner' | 'bar' | 'dots';

type Props = {
  variant?: LoaderVariant;
  message?: string;
  /** لو وفّرت نسبة (0..100) سيُعرض تقدّم دقيق في spinner/bar */
  progress?: number;
  /** ملء الشاشة مع تعتيم الخلفية */
  fullscreen?: boolean;
  /** استخدم تأثير Blur خفيف بالخلفية */
  blur?: boolean;
  /** حجم الدائرة في وضع spinner */
  size?: number;
  /** ارتفاع بطاقة المحتوى داخليًا */
  height?: number | string;
  /** كلاس إضافي لو حبيت */
  className?: string;
};

export default function Loader({
  variant = 'spinner',
  message = 'Loading…',
  progress,
  fullscreen,
  blur = true,
  size = 48,
  height = 160,
  className,
}: Props) {
  const showProgress = typeof progress === 'number';

  const LoaderVisual = useMemo(() => {
    if (variant === 'bar') {
      return (
        <Stack sx={{ width: '100%', gap: 1 }}>
          <LinearProgress
            variant={showProgress ? 'determinate' : 'indeterminate'}
            value={progress}
            sx={{
              height: 8,
              borderRadius: 999,
              backgroundColor: (t) => t.palette.action.hover,
              '& .MuiLinearProgress-bar': { borderRadius: 999 },
            }}
          />
          {showProgress && (
            <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
              {Math.round(progress!)}%
            </Typography>
          )}
        </Stack>
      );
    }

    if (variant === 'dots') {
      return (
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            '& > span': {
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: 'primary.main',
              animation: 'kk-bounce 1s infinite ease-in-out',
            },
            '& > span:nth-of-type(2)': { animationDelay: '0.15s' },
            '& > span:nth-of-type(3)': { animationDelay: '0.3s' },
            '@keyframes kk-bounce': {
              '0%, 80%, 100%': { transform: 'scale(0.8)', opacity: 0.6 },
              '40%': { transform: 'scale(1)', opacity: 1 },
            },
          }}
          aria-hidden
        >
          <span />
          <span />
          <span />
        </Box>
      );
    }

    // spinner (default)
    return (
      <Box sx={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
        {/* هالة جمالية خلف السبينر */}
        <Box
          sx={{
            position: 'absolute',
            inset: -16,
            borderRadius: 4,
            background:
              'radial-gradient(120% 120% at 20% 20%, rgba(14,165,233,.12) 0%, rgba(14,165,233,.06) 60%, transparent 100%)',
            filter: 'blur(8px)',
          }}
        />
        <CircularProgress
          size={size}
          thickness={4}
          variant={showProgress ? 'determinate' : 'indeterminate'}
          value={progress}
        />
        {showProgress && (
          <Typography
            variant="caption"
            sx={{ position: 'absolute', fontWeight: 700 }}
            color="text.secondary"
          >
            {Math.round(progress!)}%
          </Typography>
        )}
      </Box>
    );
  }, [variant, size, showProgress, progress]);

  const CardBody = (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        maxWidth: 420,
        borderRadius: 4,
        border: (t) => `1px solid ${t.palette.divider}`,
        background: (t) =>
          `linear-gradient(180deg, ${t.palette.background.paper} 0%, ${t.palette.background.default} 100%)`,
        boxShadow: (t) => `0 20px 50px ${t.palette.primary.main}1A`,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack alignItems="center" spacing={2} sx={{ minHeight: height, justifyContent: 'center' }}>
          {LoaderVisual}
          <Typography variant="body2" color="text.secondary" role="status" aria-live="polite">
            {message}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );

  if (fullscreen) {
    return (
      <Backdrop
        open
        className={className}
        sx={{
          color: '#fff',
          zIndex: (t) => t.zIndex.modal + 1,
          backgroundColor: (t) =>
            blur ? `${t.palette.background.default}CC` : `${t.palette.background.default}E6`,
          backdropFilter: blur ? 'saturate(140%) blur(6px)' : 'none',
        }}
      >
        {CardBody}
      </Backdrop>
    );
  }

  return (
    <Box
      className={className}
      sx={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        py: 4,
      }}
      aria-busy="true"
    >
      {CardBody}
    </Box>
  );
}
