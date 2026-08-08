import { create } from "zustand";


type Preference = {
    soundEnable: boolean,
    setSoundEnable: (soundEnable: boolean) => void
}

export const usePreference = create<Preference>((set) => ({
    soundEnable: true,
    setSoundEnable: (soundEnable: boolean) => set ({soundEnable}),
}))