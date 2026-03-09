export const PIPELINE_STAGES = [
    'New Lead',
    'Contacted',
    'Requirement Collected',
    'Property Suggested',
    'Visit Scheduled',
    'Visit Completed',
    'Booked',
    'Lost'
];

export const initialLeads = [
    {
        id: 'L-1001',
        name: 'Amit Saxena',
        phone: '+91 9876543210',
        source: 'Website Form',
        timestamp: '2026-03-09T10:00:00Z',
        agent: 'Rahul Verma',
        status: 'New Lead',
        location: 'HSR Layout',
        lastActivity: '2026-03-09T10:00:00Z',
        tags: ['Residential'],
        visits: []
    },
    {
        id: 'L-1002',
        name: 'Nikhil Agarwal',
        phone: '+91 9876543211',
        source: 'WhatsApp',
        timestamp: '2026-03-08T14:30:00Z',
        agent: 'Anita Desai',
        status: 'Contacted',
        location: 'JP Nagar',
        lastActivity: '2026-03-08T14:30:00Z',
        tags: ['Commercial'],
        visits: []
    },
    {
        id: 'L-1003',
        name: 'Divya Nair',
        phone: '+91 9876543212',
        source: 'Instagram',
        timestamp: '2026-03-07T09:15:00Z',
        agent: 'Priya Sharma',
        status: 'Visit Scheduled',
        location: 'Indiranagar',
        lastActivity: '2026-03-07T09:15:00Z',
        tags: ['Rental'],
        visits: [{ property: 'PG Bliss HSR', date: '2026-03-10', time: '11:00 AM', status: 'Scheduled' }]
    },
];

export const agents = ['Rahul Verma', 'Anita Desai', 'Priya Sharma', 'Vikram Singh'];

export const statsData = [
    { label: 'Total Leads Received', value: '14', change: '+ 12%', trend: 'up', icon: 'users' },
    { label: 'Visits Scheduled', value: '3', change: '+ 15%', trend: 'up', icon: 'calendar' },
    { label: 'Bookings Confirmed', value: '1', change: '+ 22%', trend: 'up', icon: 'check' },
    { label: 'Lead Conversion Rate', value: '7.1 %', change: '+ 5%', trend: 'up', icon: 'trending-up' },
];

export const leadSources = [
    { name: 'Phone Call', value: 40, color: '#f27b21' },
    { name: 'WhatsApp', value: 25, color: '#25D366' },
    { name: 'Website', value: 15, color: '#3b82f6' },
    { name: 'Instagram', value: 10, color: '#E1306C' },
    { name: 'Landing Page', value: 7, color: '#8b5cf6' },
    { name: 'Facebook', value: 3, color: '#1877F2' },
];
