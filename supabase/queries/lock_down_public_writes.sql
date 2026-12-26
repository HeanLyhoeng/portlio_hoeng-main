-- Removes policies that let anyone holding the public key change content.
-- Public read stays, and so do the contact and trial forms.
-- Editing from the Supabase Dashboard keeps working.
begin;

drop policy if exists "Allow public insert access" on public.projects;
drop policy if exists "Allow public update access" on public.projects;

drop policy if exists "Allow public insert access" on public.products;
drop policy if exists "Allow public update access" on public.products;
drop policy if exists "Allow public delete access" on public.products;

-- Any signed-in user could add themselves here; the second policy recurses.
drop policy if exists "admins_insert" on public.admins;
drop policy if exists "admins can read admin list" on public.admins;

drop policy if exists "Public Upload" on storage.objects;
drop policy if exists "Allow public insert access" on storage.objects;
drop policy if exists "Allow authenticated upload" on storage.objects;
drop policy if exists "Allow authenticated update" on storage.objects;
drop policy if exists "Allow public insert access for images" on storage.objects;
drop policy if exists "Allow public update access for images" on storage.objects;
drop policy if exists "Allow public delete access for images" on storage.objects;
drop policy if exists "Allow public insert access for avatars" on storage.objects;
drop policy if exists "Allow public update access for avatars" on storage.objects;
drop policy if exists "Allow public delete access for avatars" on storage.objects;

commit;
