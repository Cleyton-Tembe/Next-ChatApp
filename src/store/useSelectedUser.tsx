import { User } from "@/db/dummy";
import { create } from "zustand";


export type SelectedUserState = {
    selectedUser: User | null;
    setSelectedUser: (user: User | null) => void;
}

export const useSelectedUser = create<SelectedUserState>((set) => ({
    selectedUser: null,
    setSelectedUser: (user) => set({selectedUser: user})
}))