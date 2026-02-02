import { create } from 'zustand';
import { addDays, format, startOfToday, subDays } from 'date-fns';

interface CalendarState {
    currentDate: Date;
    selectedDoctorId: string | null;
    searchQuery: string;

    setDate: (date: Date) => void;
    nextDay: () => void;
    prevDay: () => void;
    setSearchQuery: (query: string) => void;
    setSelectedDoctorId: (id: string | null) => void;
}

export const useCalendarStore = create<CalendarState>((set) => ({
    currentDate: startOfToday(),
    selectedDoctorId: null,
    searchQuery: '',

    setDate: (date) => set({ currentDate: date }),
    nextDay: () => set((state) => ({ currentDate: addDays(state.currentDate, 1) })),
    prevDay: () => set((state) => ({ currentDate: subDays(state.currentDate, 1) })),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setSelectedDoctorId: (id) => set({ selectedDoctorId: id }),
}));
