-- Create these buckets in Supabase Storage first:
-- trust-gallery-pending: PRIVATE
-- trust-gallery-public: PUBLIC (contains only reviewed and approved media).
-- Do not put unreviewed student photographs in the public bucket.

create policy "Editors upload pending gallery media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'trust-gallery-pending'
  and exists (
    select 1 from public.admin_profiles p
    where p.user_id = (select auth.uid())
      and p.role in ('super_admin', 'content_editor')
  )
);

create policy "Editors view pending gallery media"
on storage.objects for select to authenticated
using (
  bucket_id = 'trust-gallery-pending'
  and exists (
    select 1 from public.admin_profiles p
    where p.user_id = (select auth.uid())
      and p.role in ('super_admin', 'content_editor')
  )
);

create policy "Editors delete pending gallery media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'trust-gallery-pending'
  and exists (
    select 1 from public.admin_profiles p
    where p.user_id = (select auth.uid())
      and p.role in ('super_admin', 'content_editor')
  )
);

create policy "Editors publish approved gallery media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'trust-gallery-public'
  and exists (
    select 1 from public.admin_profiles p
    where p.user_id = (select auth.uid())
      and p.role in ('super_admin', 'content_editor')
  )
);

create policy "Editors remove published gallery media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'trust-gallery-public'
  and exists (
    select 1 from public.admin_profiles p
    where p.user_id = (select auth.uid())
      and p.role in ('super_admin', 'content_editor')
  )
);
