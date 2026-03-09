import React from 'react';
import { Construction } from 'lucide-react';

const PlaceholderView = ({ title }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: 'calc(100vh - 80px)',
            color: 'var(--text-muted)',
            padding: '40px',
            textAlign: 'center'
        }}>
            <Construction size={64} style={{ marginBottom: '24px', color: 'var(--accent)' }} />
            <h2 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>{title} Module</h2>
            <p style={{ maxWidth: '400px' }}>
                This module is currently under development to match the Gharpayy CRM MVP specifications.
            </p>
            <button
                style={{
                    marginTop: '24px',
                    padding: '10px 20px',
                    background: 'var(--accent)',
                    color: 'white',
                    fontWeight: '600',
                    borderRadius: '8px'
                }}
                onClick={() => window.history.back()}
            >
                Go Back
            </button>
        </div>
    );
};

export default PlaceholderView;
