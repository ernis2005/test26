import React from 'react';
import { User, Info } from 'lucide-react';
import { EventContentArg } from '@fullcalendar/core';
import styles from '../calendar.module.scss';

interface ResourceLabelContentArg {
    resource: {
        title: string;
        extendedProps: {
            specialty: string;
        };
    };
}

export const renderResourceHeader = (info: ResourceLabelContentArg) => {
    const { title, extendedProps } = info.resource;
    return (
        <div className={styles.resourceHeader}>
            <div className={styles.doctorAvatar}>
                <User size={16} />
            </div>
            <div className={styles.doctorInfo}>
                <div className={styles.doctorName}>{title}</div>
                <div className={styles.doctorSpecialty}>{extendedProps.specialty}</div>
            </div>
        </div>
    );
};

export const renderEventContent = (eventInfo: EventContentArg) => {
    const { extendedProps } = eventInfo.event;
    return (
        <div className={styles.eventContent}>
            <div className={styles.eventHeader}>
                <span className={styles.eventTime}>{eventInfo.timeText}</span>
                <Info size={14} className={styles.infoIcon} />
            </div>

            <div className={styles.eventBody}>
                <div className={styles.eventPatient}>{extendedProps.patient}</div>
                <div className={styles.eventType}>{extendedProps.type}</div>
            </div>

            <div className={styles.tooltip}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{extendedProps.patient}</div>
                <div>📱 {extendedProps.phone}</div>
                <div>Status: {extendedProps.status}</div>
                <div>Type: {extendedProps.type}</div>
                {extendedProps.comment && <div style={{ marginTop: 4, fontStyle: 'italic', color: '#cbd5e1' }}>"{extendedProps.comment}"</div>}
            </div>
        </div>
    );
};
