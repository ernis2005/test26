export type AppointmentStatus = 'pending' | 'arrived' | 'completed' | 'cancelled';
export type AppointmentType = 'consultation' | 'treatment' | 'checkup';

export interface Appointment {
    id: string;
    timeStart: string; // "HH:MM"
    timeEnd: string; // "HH:MM"
    patient: string;
    phone: string;
    status: AppointmentStatus;
    type: AppointmentType;
    comment?: string;
    doctorId: string;
}

export interface Doctor {
    id: string;
    name: string;
    specialty: string;
    avatarUrl?: string;
    appointments: Appointment[];
}

export const MOCK_DOCTORS: Doctor[] = [
    {
        id: 'd1',
        name: 'Рустам Торогелдие',
        specialty: 'Терапевт Имплантолог',
        appointments: [
            {
                id: 'a1',
                timeStart: '09:00',
                timeEnd: '10:00',
                patient: 'Денис Иванов',
                phone: '996550111222',
                status: 'arrived',
                type: 'treatment',
                comment: 'Острая боль',
                doctorId: 'd1',
            },
            {
                id: 'a2',
                timeStart: '12:00',
                timeEnd: '12:30',
                patient: 'Алина Каримова',
                phone: '996555112233',
                status: 'pending',
                type: 'consultation',
                comment: 'Первичный осмотр',
                doctorId: 'd1',
            },
            {
                id: 'a3',
                timeStart: '15:00',
                timeEnd: '16:30',
                patient: 'Ринат Иманкулов',
                phone: '996550002342',
                status: 'arrived',
                type: 'treatment',
                comment: 'Установка пломбы',
                doctorId: 'd1',
            },
            {
                id: 'a4',
                timeStart: '17:00',
                timeEnd: '18:00',
                patient: 'Ольга Петрова',
                phone: '996555998877',
                status: 'completed',
                type: 'checkup',
                comment: 'Повторный прием',
                doctorId: 'd1',
            }
        ],
    },
    {
        id: 'd2',
        name: 'Елена Смирнова',
        specialty: 'Ортодонт',
        appointments: [
            {
                id: 'a5',
                timeStart: '10:00',
                timeEnd: '11:00',
                patient: 'Марат Осмонов',
                phone: '996777889900',
                status: 'completed',
                type: 'checkup',
                comment: 'Коррекция брекетов',
                doctorId: 'd2',
            },
            {
                id: 'a6',
                timeStart: '13:00',
                timeEnd: '14:30',
                patient: 'Светлана Ким',
                phone: '996700112233',
                status: 'pending',
                type: 'treatment',
                comment: 'Установка ретейнера',
                doctorId: 'd2',
            }
        ],
    },
    {
        id: 'd3',
        name: 'Азат Касымов',
        specialty: 'Хирург',
        appointments: [
            {
                id: 'a7',
                timeStart: '09:30',
                timeEnd: '10:30',
                patient: 'Игорь Сидоров',
                phone: '996555444333',
                status: 'arrived',
                type: 'consultation',
                comment: 'Удаление зуба мудрости',
                doctorId: 'd3',
            },
            {
                id: 'a8',
                timeStart: '11:00',
                timeEnd: '12:00',
                patient: 'Екатерина Морозова',
                phone: '996555666777',
                status: 'cancelled',
                type: 'checkup',
                comment: 'Отмена пациентом',
                doctorId: 'd3',
            }
        ],
    },
    {
        id: 'd4',
        name: 'Мадина Алиева',
        specialty: 'Детский врач',
        appointments: [
            {
                id: 'a9',
                timeStart: '14:00',
                timeEnd: '14:45',
                patient: 'Денис Петров',
                phone: '996500123456',
                status: 'arrived',
                type: 'treatment',
                comment: 'Кариес',
                doctorId: 'd4',
            },
            {
                id: 'a10',
                timeStart: '15:30',
                timeEnd: '16:15',
                patient: 'София Ли',
                phone: '996500998877',
                status: 'pending',
                type: 'consultation',
                comment: 'Осмотр',
                doctorId: 'd4',
            },
            {
                id: 'a11',
                timeStart: '16:30',
                timeEnd: '17:30',
                patient: 'Артем Кравцов',
                phone: '996500554433',
                status: 'completed',
                type: 'treatment',
                comment: 'Чистка',
                doctorId: 'd4',
            }
        ],
    }
];
