'use client';

import React from 'react';
import styles from './Sidebar.module.scss';
import { Calendar, LayoutDashboard, Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const MENU_ITEMS = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Календарь', icon: Calendar, path: '/' }, 
    { name: 'Пациенты', icon: Stethoscope, path: '/patients' },
];

export const Sidebar = () => {
    const pathname = usePathname();
    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <Stethoscope size={28} />
                <span>MedApp</span>
            </div>

            <nav className={styles.nav}>
                {MENU_ITEMS.map((item) => {
                    const isActive = pathname === item.path || (item.path === '/' && pathname === '/calendar');
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={clsx(styles.item, { [styles.active]: isActive })}
                        >
                            <item.icon className={styles.icon} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
};
