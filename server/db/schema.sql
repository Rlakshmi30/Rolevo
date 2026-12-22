CREATE TABLE IF NOT EXISTS users (
    id            BIGSERIAL PRIMARY KEY,
    email         TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role          TEXT NOT NULL CHECK (role IN ('student', 'recruiter')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS students (
    user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone TEXT UNIQUE,
    college TEXT,
    degree TEXT,
    grad_year TEXT, 
    skills TEXT[] NOT NULL DEFAULT '{}',
    bio TEXT,
    resume_path TEXT,
    resume_oiginal_name TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS companies (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    websites TEXT,
    hr_email TEXT,
    logo_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS recruiters (
    user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    company_id BIGINT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS jobs (
    id BIGSERIAL PRIMARY KEY,
    company_id BIGINT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT,
    is_remote BOOLEAN NOT NULL DEFAULT false,
    job_type TEXT NOT NULL CHECK (job_type IN ('internship', 'full-time', 'part-time', 'contract')),
    pay TEXT,
    skills TEXT[] NOT NULL DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS swipes (
    student_id BIGINT NOT NULL REFERENCES students(user_id) ON DELETE CASCADE,
    job_id BIGINT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'sent'
        CHECK (status IN ('sent', 'viewed', 'shortlisted', 'rejected', 'hired')),
        profile_snapshot JSONB NOT NULL,
        resume_path TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
         UNIQUE (student_id, job_id)
);
CREATE TABLE IF NOT EXISTS skipped_jobs (
    student_id BIGINT NOT NULL
    REFERENCES students(user_id) ON DELETE CASCADE,

    job_id BIGINT NOT NULL
    REFERENCES jobs(id) ON DELETE CASCADE
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    PRIMARY KEY (student_id, job_id)
);
CREATE INDEX IF NOT EXISTS idx_jobs_status_created
ON jobs(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_jobs_company
ON jobs(company_id);

CREATE INDEX IF NOT EXISTS idx_swipes_job
ON swipes(job_id);

CREATE INDEX IF NOT EXISTS idx_skipped_jobs_job
ON skipped_jobs(job_id);
