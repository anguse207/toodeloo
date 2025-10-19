import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Stack,
  Tooltip,
} from '@mui/material';
import SnoozeIcon from '@mui/icons-material/Snooze';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';

interface TaskCardProps {
  title: string;
  dateTime: Date;
}

const TaskCard: React.FC<TaskCardProps> = ({ title, dateTime }) => {
  return (
    <Card variant="outlined" sx={{ maxWidth: 500, margin: 2 }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack>
            <Typography variant="h6">{title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {dateTime.toLocaleString()}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1}>
            <Tooltip title="Snooze">
              <IconButton color="primary" onClick={() => console.log('Task snoozed')}>
                <SnoozeIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Complete">
              <IconButton color="success" onClick={() => console.log('Task completed')}>
                <CheckCircleIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete">
              <IconButton color="error" onClick={() => console.log('Task deleted')}>
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default TaskCard;
