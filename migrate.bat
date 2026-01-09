@echo off
set DATABASE_URL=postgresql://postgres:vmjqksyyCMp32F8x@aws-0-us-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true
npx prisma migrate dev --name update_schema_for_supabase
pause 