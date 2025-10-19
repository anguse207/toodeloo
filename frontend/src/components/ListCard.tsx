import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Stack,
  Tooltip,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

interface ListCardProps {
  id: string;
  label: string;
  dateTime: Date;
}

const ListCard: React.FC<ListCardProps> = ({ id, label, dateTime }) => {
  const navigate = useNavigate();

  return (
    <Card variant="outlined" sx={{ maxWidth: 500, margin: 2 }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack>
            <Typography variant="h6">{label}</Typography>
            <Typography variant="body2" color="text.secondary">
              {dateTime.toLocaleString()}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1}>
          <Tooltip title="Open">
              <IconButton color="primary" onClick={() => navigate(`/list/${id}`, { replace: true })}>
                <OpenInNewIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete">
              <IconButton color="error" onClick={() => console.log('List deleted')}>
                <DeleteIcon />
              </IconButton>
            </Tooltip>            
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ListCard;
