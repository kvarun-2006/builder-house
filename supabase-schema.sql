create table waitlist (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  occupation text not null,
  interested_in text[] not null,
  stay_duration text not null,
  pricing_interest text not null,
  additional_comments text,
  created_at timestamp with time zone default now()
);

create index idx_waitlist_email on waitlist (email);
create index idx_waitlist_created_at on waitlist (created_at);
