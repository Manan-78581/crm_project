# Gharpayy CRM - System Architecture & MVP Design

## Technical Expectations
To build a production-grade system matching this objective, we would need:
- **Frontend**: React (Vite) for a fast, reactive UI, Tailwind CSS for styling, and Framer Motion for the polished premium feel.
- **Backend**: Node.js with NestJS or Go for the Lead Management API.
- **Database**: PostgreSQL (Relational) is ideal for structured lead data, status history, and associations (agents, properties, visits).
- **Automation**: Redis-backed workers for Round Robin assignment and triggering follow-up reminders.
- **Integrations**: Twilio/WhatsApp Business API for message capturing and SendGrid for email notifications.

## System Architecture
The system follows a typical **Client-Server-Database** architecture with an **Integration Layer** for external lead sources.

1.  **Lead Ingestion Layer**: 
    - Webhooks from Tally.so, Google Forms, and Calendly hit our backend ingest endpoints.
    - An `IngestionWorker` sanitizes the data and puts it into the `leads` table.
2.  **Assignment Engine**:
    - Triggered by new lead creation.
    - Implements **Round Robin** or **Workload Balancing** logic to link a `lead_id` to an `agent_id`.
3.  **CRM Dashboard (The UI built in this MVP)**:
    - Real-time Pipeline (Kanban) for movement across status stages.
    - Statistics engine for conversion rates and agent performance.
4.  **Reminder System**:
    - A scheduled job (Cron) runs every hour to check `last_activity_at`.
    - Triggers notifications to agents via Push or WhatsApp for inactive leads.

## Database Design (Schema Concept)
- **Leads**: `id`, `name`, `phone`, `source`, `status_id`, `assigned_agent_id`, `created_at`, `last_activity_at`.
- **Status_History**: `id`, `lead_id`, `from_status`, `to_status`, `timestamp`. (Used for pipeline velocity analytics).
- **Visits**: `id`, `lead_id`, `property_id`, `scheduled_at`, `status` (Scheduled/Completed/No-show).
- **Agents**: `id`, `name`, `email`, `active_load_count`.

## Scaling for Production
- **Horizontal Scaling**: Backend services can be containerized (Docker) and scaled across multiple instances.
- **Database Sharding/Read Replicas**: As the volume of historical leads grows, read replicas can handle analytics queries without slowing down lead capture.
- **Real-time Updates**: Implement WebSockets (Socket.io) so agents see new leads immediately without refreshing.
- **Resilient Workers**: Use BullMQ (Redis) to ensure no lead is lost even if a service goes down during assignment.

## Tools Used in MVP
- **Framework**: Vite + React
- **Icons**: Lucide-React
- **Charts**: Recharts
- **State**: React Hooks (Centralized in App.jsx for demonstration)
- **Styling**: Vanilla CSS (Custom Variable Design System)
