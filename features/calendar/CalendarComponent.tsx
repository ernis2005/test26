'use client';

import React, { useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import resourceTimeGridPlugin from '@fullcalendar/resource-timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import scrollGridPlugin from '@fullcalendar/scrollgrid';
import styles from './calendar.module.scss';
import { useCalendarStore } from '@/store/useCalendarStore';
import { CalendarHeader } from './components/CalendarHeader';
import { renderResourceHeader, renderEventContent } from './components/CalendarRenderers';
import { useCalendarCommon } from './hooks/useCalendarCommon';

export const CalendarFeature = () => {
    const { currentDate, nextDay, prevDay, searchQuery } = useCalendarStore();
    const calendarRef = useRef<FullCalendar>(null);

    const { resources, events } = useCalendarCommon(calendarRef);

    return (
        <div className={styles.container}>
            <CalendarHeader
                currentDate={currentDate}
                onPrevDay={prevDay}
                onNextDay={nextDay}
                searchQuery={searchQuery}
                onSearchChange={(val) => useCalendarStore.setState({ searchQuery: val })}
            />

            <div className={styles.calendarWrapper}>
                <FullCalendar
                    ref={calendarRef}
                    plugins={[resourceTimeGridPlugin, interactionPlugin, scrollGridPlugin]}
                    initialView="resourceTimeGridDay"
                    resources={resources}
                    events={events}
                    schedulerLicenseKey="CC-Attribution-NonCommercial-NoDerivatives"
                    slotMinTime="08:00:00"
                    slotMaxTime="20:00:00"
                    allDaySlot={false}
                    slotDuration="00:30:00"
                    height="100%"
                    headerToolbar={false}
                    locale="ru"
                    resourceLabelContent={renderResourceHeader}
                    eventContent={renderEventContent}
                    eventBorderColor="transparent"
                    dayMinWidth={200}
                    nowIndicator
                />
            </div>
        </div>
    );
};
