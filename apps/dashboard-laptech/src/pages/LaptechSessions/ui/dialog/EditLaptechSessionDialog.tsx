import React, { useEffect, useMemo, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  Divider,
  CircularProgress,
  IconButton,
  Chip,
  Box,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';

import type { LaptechSession } from '../../model/laptechSessions.types';

type Props = {
  open: boolean;
  session: LaptechSession | null;
  onClose: () => void;
  onSubmit: (params: { analysis: string; file: File | null }) => Promise<void> | void;
  isSubmitting?: boolean;
};

const EditLaptechSessionDialog: React.FC<Props> = ({
  open,
  session,
  onClose,
  onSubmit,
  isSubmitting = false,
}) => {
  const theme = useTheme();
  const [analysis, setAnalysis] = useState('');
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (open && session) {
      setAnalysis(session.Analysis_Explanation ?? '');
      setFile(null);
    }
  }, [open, session]);

  const title = useMemo(() => {
    if (!session) return 'Edit Session';
    return `Edit Session #${session.id}`;
  }, [session]);

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: `0 18px 60px ${alpha(theme.palette.common.black, 0.22)}`,
        },
      }}
    >
      <DialogTitle
        sx={{
          position: 'relative',
          pb: 2,
          background: `radial-gradient(900px 260px at 12% 0%, ${alpha(
            theme.palette.primary.main,
            0.22
          )}, transparent 55%),
          radial-gradient(900px 260px at 88% 20%, ${alpha(
            theme.palette.secondary.main,
            0.18
          )}, transparent 55%)`,
        }}
      >
        <Stack spacing={0.75}>
          <Typography variant="h6" fontWeight={900}>
            {title}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Update the analysis explanation and optionally upload a new result file.
          </Typography>
        </Stack>

        <IconButton
          onClick={onClose}
          disabled={isSubmitting}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.common.white, theme.palette.mode === 'dark' ? 0.06 : 0.7),
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2.5, my: 2 }}>
        <Stack spacing={2.25}>
          <Box
            sx={{
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: alpha(
                theme.palette.primary.main,
                theme.palette.mode === 'dark' ? 0.08 : 0.04
              ),
              p: 2,
            }}
          >
            <Typography variant="subtitle2" fontWeight={800}>
              Analysis Explanation
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              Please be clear and concise (this will be shown in the session record).
            </Typography>
          </Box>

          <TextField
            label="Analysis Explanation"
            value={analysis}
            onChange={(e) => setAnalysis(e.target.value)}
            multiline
            minRows={5}
            fullWidth
            disabled={isSubmitting}
            sx={{
              '& .MuiOutlinedInput-root': { borderRadius: 2 },
            }}
          />

          <Divider />

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.25}
            alignItems={{ sm: 'center' }}
          >
            <Button
              component="label"
              variant="outlined"
              disabled={isSubmitting}
              startIcon={<UploadFileOutlinedIcon />}
              sx={{ borderRadius: 2, height: 44, px: 2, color: "black", borderColor: "black" }}
            >
              Choose file
              <input hidden type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            </Button>

            {file ? (
              <Chip
                label={file.name}
                onDelete={isSubmitting ? undefined : () => setFile(null)}
                sx={{ borderRadius: 2, maxWidth: '100%' }}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                No file selected
              </Typography>
            )}
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} disabled={isSubmitting} sx={{ borderRadius: 2, height: 42, color: "black" }}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={() => onSubmit({ analysis, file })}
          disabled={isSubmitting || !analysis.trim()}
          startIcon={
            isSubmitting ? <CircularProgress size={18} /> : <SaveRoundedIcon fontSize="small" />
          }
          sx={{
            borderRadius: 2,
            height: 42,
            px: 2.25,
            fontWeight: 800,
            '&:hover': {
              color: 'white',
            },
          }}
        >
          Save changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditLaptechSessionDialog;
