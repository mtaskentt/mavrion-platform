#!/bin/sh
set -eu

: "${MAVRION_APP_PASSWORD:?MAVRION_APP_PASSWORD must be set}"

psql --set=ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" --set=app_password="$MAVRION_APP_PASSWORD" <<'SQL'
CREATE ROLE mavrion_app LOGIN PASSWORD :'app_password';
GRANT CONNECT ON DATABASE mavrion TO mavrion_app;
GRANT USAGE ON SCHEMA public TO mavrion_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE members, member_profiles, auth_challenges, member_sessions TO mavrion_app;
GRANT SELECT, INSERT ON TABLE audit_events TO mavrion_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO mavrion_app;
SQL
