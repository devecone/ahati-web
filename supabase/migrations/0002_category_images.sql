alter table public.categories
  add column if not exists image_path text;

create or replace function public.audit_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  next_action text;
  row_id uuid;
  old_row jsonb;
  new_row jsonb;
begin
  if tg_op = 'DELETE' then
    next_action := 'delete';
    row_id := old.id;
    old_row := to_jsonb(old);
  elsif tg_op = 'INSERT' then
    next_action := 'create';
    row_id := new.id;
    new_row := to_jsonb(new);
  else
    next_action := 'update';
    row_id := new.id;
    old_row := to_jsonb(old);
    new_row := to_jsonb(new);

    if tg_table_name in ('works', 'artists') then
      if old.publish_state is distinct from new.publish_state then
        next_action := case
          when new.publish_state = 'published' then 'publish'
          else 'unpublish'
        end;
      end if;
    end if;
    if tg_table_name = 'works' then
      if old.availability is distinct from new.availability then
        next_action := 'set_availability';
      end if;
    end if;
    if tg_table_name = 'staff_profiles' then
      if old.role is distinct from new.role then
        next_action := 'set_role';
      end if;
    end if;
  end if;

  insert into public.audit_log (actor_id, action, entity, entity_id, before, after)
  values (auth.uid(), next_action, tg_table_name, row_id, old_row, new_row);

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

update public.categories set image_path = 'categories/paintings.jpg' where slug = 'paintings';
update public.categories set image_path = 'categories/paper.jpg' where slug = 'paper';
update public.categories set image_path = 'categories/photography.jpg' where slug = 'photography';
update public.categories set image_path = 'categories/sculpture.jpg' where slug = 'sculpture';
update public.categories set image_path = 'categories/prints.avif' where slug = 'prints';

notify pgrst, 'reload schema';
