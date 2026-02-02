import { useMemo, useEffect, RefObject } from 'react';
import FullCalendar from '@fullcalendar/react';
import { EventInput } from '@fullcalendar/core';
import { useCalendarStore } from '@/store/useCalendarStore';
import { MOCK_DOCTORS } from '@/utils/mockData';
import { format } from 'date-fns';

interface ResourceInput {
    id: string;
    title: string;
    extendedProps: {
        specialty: string;
        avatarUrl?: string;
    };
}

export const useCalendarCommon = (calendarRef: RefObject<FullCalendar | null>) => {
    const { currentDate, searchQuery } = useCalendarStore();

    useEffect(() => {
        if (calendarRef.current) {
            const timeoutId = setTimeout(() => {
                calendarRef.current?.getApi().gotoDate(currentDate);
            }, 0);
            return () => clearTimeout(timeoutId);
        }
    }, [currentDate, calendarRef]);

    const resources = useMemo<ResourceInput[]>(() => {
        return MOCK_DOCTORS.map(doc => ({
            id: doc.id,
            title: doc.name,
            extendedProps: {
                specialty: doc.specialty,
                avatarUrl: doc.avatarUrl
            }
        }));
    }, []);

    const events = useMemo<EventInput[]>(() => {
        const allAppointments: EventInput[] = [];
        const currentYMD = format(currentDate, 'yyyy-MM-dd');

        MOCK_DOCTORS.forEach(doc => {
            doc.appointments.forEach(appt => {
                const start = `${currentYMD}T${appt.timeStart}:00`;
                const end = `${currentYMD}T${appt.timeEnd}:00`;

                const satisfiesSearch = !searchQuery ||
                    appt.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    appt.phone.includes(searchQuery);

                if (satisfiesSearch) {
                    allAppointments.push({
                        id: appt.id,
                        resourceId: doc.id,
                        title: appt.patient,
                        start: start,
                        end: end,
                        extendedProps: {
                            status: appt.status,
                            phone: appt.phone,
                            type: appt.type,
                            comment: appt.comment,
                            patient: appt.patient,
                            specialty: doc.specialty
                        },
                        classNames: [`status-${appt.status}`]
                    });
                }
            });
        });
        return allAppointments;
    }, [currentDate, searchQuery]);

    return { resources, events };
};
