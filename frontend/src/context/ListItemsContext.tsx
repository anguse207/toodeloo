// context/TaskListContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { List } from '../models/Core';
import { ReadLists } from '../api/list/ReadLists';

interface ListItemsContextProps {
  listItems: List[];
  refreshListItems: () => Promise<void>;
}

export const ListItemsContext = createContext<ListItemsContextProps | undefined>(undefined);

export const ListItemsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [listItems, setListItems] = useState<List[]>([]);

  const refreshListItems = async () => {
    const Lists = await ReadLists() ?? [];

    // debug
    console.log('Fetched lists:', Lists);
    // Sort lists by origin_time
    Lists.sort((a, b) => {
      return b.origin_time - a.origin_time;
    });

    // debug
    console.log('Sorted lists:', Lists);

    setListItems(Lists);
  };

  useEffect(() => {
    refreshListItems();
  }, []);

  return (
    <ListItemsContext.Provider value={{ listItems, refreshListItems }}>
      {children}
    </ListItemsContext.Provider>
  );
};

export const useListItems = () => {
  const ctx = useContext(ListItemsContext);
  if (!ctx) throw new Error('useListItems must be used within a ListItemsContext');
  return ctx;
};
