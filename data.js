// ==========================================
// 1. DATA DEFINITIONS
// ==========================================
const chartData = {
    labels: ['26 May', '2 Jun', '9 Jun', '16 Jun', '23 Jun', '30 Jun', '6 Jul', '13 Jul'],
    currentWeek: [180, 310, 540, 510, 810, 710, 450, 540],
    previousWeek: [300, 210, 260, 350, 330, 420, 340, 230]
};

const donutData = [
    { label: 'En línea', value: 12, percentage: 80, color: '#10B981' },
    { label: 'Desconectados', value: 2, percentage: 13, color: '#F59E0B' },
    { label: 'Mantenimiento', value: 1, percentage: 7, color: '#64748B' }
];

const departmentsData = [
    { name: 'Administración', count: 42, color: '#2563EB' },
    { name: 'Operaciones', count: 66, color: '#10B981' },
    { name: 'Recursos Humanos', count: 28, color: '#F59E0B' },
    { name: 'Ventas', count: 35, color: '#7C3AED' },
    { name: 'Soporte Técnico', count: 23, color: '#EF4444' },
    { name: 'Producción', count: 40, color: '#0AA6A6' }
];

const devicesData = [
    { name: 'BioFace X7', location: 'Puerta Principal', status: 'online' },
    { name: 'BioStation 3', location: 'Oficina 1', status: 'online' },
    { name: 'BioStation 3', location: 'Oficina 2', status: 'online' },
    { name: 'BioLite Net', location: 'Almacén', status: 'offline' },
    { name: 'BioEntry W2', location: 'Estacionamiento', status: 'online' }
];

const recordsData = [
    { user: 'María Gómez', id: '1001', device: 'BioFace X7', location: 'Puerta Principal', type: 'Entrada', date: '13/06/2025 08:48', method: 'Huella' },
    { user: 'Carlos Ruiz', id: '1002', device: 'BioStation 3', location: 'Oficina 1', type: 'Salida', date: '13/06/2025 17:45', method: 'Tarjeta' },
    { user: 'Ana Torres', id: '1003', device: 'BioFace X7', location: 'Puerta Principal', type: 'Entrada', date: '13/06/2025 08:01', method: 'Huella' },
    { user: 'Luis Martínez', id: '1004', device: 'BioStation 3', location: 'Oficina 2', type: 'Tardanza', date: '13/06/2025 08:17', method: 'Huella' },
    { user: 'Sofía López', id: '1005', device: 'BioFace X7', location: 'Puerta Principal', type: 'Permiso', date: '13/06/2025 09:15', method: 'Tarjeta' }
];

const quickActionsData = [
    { id: 'sync', icon: '<i data-lucide="refresh-cw"></i>', title: 'Sincronizar hora', desc: 'Sincronizar dispositivo' },
    { id: 'download', icon: '<i data-lucide="download"></i>', title: 'Descargar registros', desc: 'Obtener archivos .csv' },
    { id: 'schedule', icon: '<i data-lucide="calendar"></i>', title: 'Crear horario', desc: 'Definir horarios' },
    { id: 'attendance', icon: '<i data-lucide="eye"></i>', title: 'Ver asistencias', desc: 'Consultar asistencias' },
    { id: 'config', icon: '<i data-lucide="settings"></i>', title: 'Configurar asistencia', desc: 'Parámetros y reglas' },
    { id: 'holidays', icon: '<i data-lucide="calendar"></i>', title: 'Días feriados', desc: 'Gestionar feriados' }
];

const employeesData = [
    { user: 'María Gómez', id: '1001', dept: 'Administración', status: 'Activo', lastAccess: 'Hace 2 horas' },
    { user: 'Carlos Ruiz', id: '1002', dept: 'Operaciones', status: 'Inactivo', lastAccess: 'Hace 3 días' },
    { user: 'Ana Torres', id: '1003', dept: 'Recursos Humanos', status: 'Activo', lastAccess: 'Hace 5 min' },
    { user: 'Luis Martínez', id: '1004', dept: 'Ventas', status: 'Activo', lastAccess: 'Hace 1 hora' },
    { user: 'Sofía López', id: '1005', dept: 'Producción', status: 'Vacaciones', lastAccess: 'Hace 1 semana' }
];
