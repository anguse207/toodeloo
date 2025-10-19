import React, { useEffect } from 'react';
import {
  AppBar,
  Box,
  Button,
  CssBaseline,
  Divider,
  Drawer,
  List as MuiList,

  Toolbar,
  Typography,
} from '@mui/material';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';
import CloseIcon from '@mui/icons-material/Close';
import ListCard from './ListCard';
import { CreateList } from '../api/list/CreateList';
import { useNavigate } from 'react-router-dom';
import type { List } from '../models/Core';

interface DashboardLayoutProps {
  nickname: string;
  listSelectorItems: List[];
  children: React.ReactNode;
}

const DrawerWidthMax = 450;
const DrawerWidthMin = 300;
 
const DashboardLayout: React.FC<DashboardLayoutProps> = ({ nickname, listSelectorItems, children }) => {
  const navigate = useNavigate();

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerWidth, setDrawerWidth] = React.useState(Math.max(DrawerWidthMin, 
                                          Math.min(window.innerWidth * 0.5, DrawerWidthMax)
                                        ));

  useEffect(() => {
    const setDrawerWidthDynamic = () => setDrawerWidth(
      Math.max(DrawerWidthMin, 
        Math.min(window.innerWidth * 0.5, DrawerWidthMax)
      )
    );

    window.addEventListener('resize', setDrawerWidthDynamic);
    return () => {
      window.removeEventListener('resize', setDrawerWidthDynamic);
    }
  }, []);

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const addList = async () => {
    const list_id = await CreateList("");
    // setDrawerOpen(false);

    // navigate to list_id
    if (list_id) {
      await navigate(`/list/${list_id}`, { replace: true });
    }
  }

  const drawer = (
    <Box
      sx={{ width: drawerWidth }}
      role="presentation"
      // onClick={toggleDrawer(false)}
      // onKeyDown={toggleDrawer(false)}
    >
      <Toolbar>
      <Button onClick={toggleDrawer(false)} color="error" variant='contained'>
        <CloseIcon />
        <Box sx={{ width: 10 }} /> {}
          Close task list
      </Button>
      </Toolbar>
      <Divider />
      <Toolbar>
      <Button onClick={addList} color="success" variant='contained'>
        <PlaylistAddIcon />
        <Box sx={{ width: 10 }} /> {}
          Add list
      </Button>
      </Toolbar>
      <Divider />
      <MuiList>
        {listSelectorItems?.map((list) => (
          
          <ListCard key={list.id}
            id={list.id}
            label={list.label}
            dateTime={new Date(list.origin_time)}
          />
          ))
        }
      </MuiList>
    </Box>
  );

  const logout = async () => {
    // TODO:
    // Delete the auth-token cookie
    // document.cookie = "auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    // Needs to be deleted server side
    // setLoginDialogOpen(true);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <AppBar color="info" position="fixed">
        <Toolbar>
          <Button onClick={toggleDrawer(true)} color="success" variant='contained'>
            <MenuOpenIcon />
            <Box sx={{ width: 10 }} /> {}
            Open Task List
          </Button>
          <Box sx={{ width: 20 }} /> {/* Spacer */}
          <Typography variant="h6" noWrap>
            Toodeloo
          </Typography>
          <Button onClick={logout} color="inherit" sx={{ marginLeft: 'auto' }}>
              {nickname}
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {drawer}
      </Drawer>

      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3 }}
        onClick={() => {
          if (drawerOpen) setDrawerOpen(false);
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;
