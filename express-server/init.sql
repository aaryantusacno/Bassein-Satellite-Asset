CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (CPF: 123456 / Password: admin)
INSERT INTO admin_users (username, password_hash)
VALUES ('123456', '$2a$10$BeOrjZ5IpYkSaF6k1xleZO2VtYajwCssEYAEpODNW/LcMwSgQ088K')
ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash;
