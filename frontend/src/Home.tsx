import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import TaskCard from './components/TaskCard';
import { useEffect, useState } from 'react';
import { ReadUser } from './api/ReadUser';
import LoginDialog from './components/LoginDialog';
import ListEditorDialog from './components/ListEditorDialog';
import { useListItems } from './context/ListItemsContext';

const Home: React.FC = () => {
  const { selectedListId } = useParams<{ selectedListId: string | undefined }>();
  const { listItems, refreshListItems } = useListItems();
  const [LoginDialogOpen, setLoginDialogOpen] = useState(false);
  const [nickname, setNickname] = useState("");
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const user = await ReadUser();

    if (user) {
      setNickname(user!.nickname + " - " + user!.oauth_provider);
    } else {
      setLoginDialogOpen(true);
    }
  };

  useEffect(() => {
    refreshListItems();
  }, [selectedListId]);

  return (
    <>
      <LoginDialog open={LoginDialogOpen}/>

      <DashboardLayout nickname={nickname} listSelectorItems={listItems}>
        <ListEditorDialog />
        <TaskCard
          title="Finish report"
          dateTime={new Date()}
        />
      </DashboardLayout>
    </>
  );
};

export default Home;
