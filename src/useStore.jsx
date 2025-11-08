
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStore = create(
  persist(
    (set, get) => ({
      
      users: [],
      
      currentId: null,

      
      addUser: ({ name, email }) =>
        set((s) => {
          const id = Date.now().toString();
          const user = { id, name, email };
          return { users: [...s.users, user], currentId: id };
        }),

      
      setCurrent: (id) => set(() => ({ currentId: id })),

      
      signOut: () => set(() => ({ currentId: null })),

      
      clearAll: () => set(() => ({ users: [], currentId: null })),
    }),
    {
      name: "signup-zustand-storage",
    }
  )
);

export default useStore;
