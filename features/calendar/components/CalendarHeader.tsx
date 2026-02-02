import React from 'react';
import { ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import styles from '../calendar.module.scss';

interface CalendarHeaderProps {
    currentDate: Date;
    onPrevDay: () => void;
    onNextDay: () => void;
    searchQuery: string;
    onSearchChange: (value: string) => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
    currentDate,
    onPrevDay,
    onNextDay,
    searchQuery,
    onSearchChange,
}) => {
    return (
        <header className={styles.header}>
            <div className={styles.searchWrapper}>
                <input
                    type="text"
                    placeholder="Поиск пациента..."
                    className={styles.searchInput}
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>

            <div className={styles.dateControls}>
                <button className={styles.navButton} onClick={onPrevDay}>
                    <ChevronLeft size={20} />
                </button>
                <h2>{format(currentDate, 'EEEE, d MMMM', { locale: ru })}</h2>
                <button className={styles.navButton} onClick={onNextDay}>
                    <ChevronRight size={20} />
                </button>
            </div>

            <div className={styles.userActions}>
                <button className={styles.iconButton}>
                    <Bell size={20} />
                </button>
                <div className={styles.userProfile}>
                    <div className={styles.avatar}>
                        <img src="https://ui-avatars.com/api/?name=Admin&background=random" alt="Admin" />
                    </div>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>Регистратор</span>
                    </div>
                </div>
            </div>
        </header>
    );
};
