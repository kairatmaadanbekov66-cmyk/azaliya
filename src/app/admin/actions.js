'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '../../lib/supabase/server';

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

export async function updateLeadStatus(formData) {
  const id = formData.get('id');
  const status = formData.get('status');

  const supabase = await createClient();
  await supabase.from('leads').update({ status }).eq('id', id);
  revalidatePath('/admin/leads');
}

export async function addRevenue(formData) {
  const filial_id = formData.get('filial_id');
  const revenue_date = formData.get('revenue_date');
  const amount = formData.get('amount');
  const orders_count = formData.get('orders_count') || null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase
    .from('daily_revenue')
    .upsert(
      { filial_id, revenue_date, amount, orders_count, created_by: user?.id },
      { onConflict: 'filial_id,revenue_date' }
    );

  revalidatePath('/admin/vyruchka');
  return { error: error?.message ?? null };
}

export async function addShift(formData) {
  const filial_id = formData.get('filial_id');
  const staff_name = formData.get('staff_name');
  const shift_date = formData.get('shift_date');
  const start_time = formData.get('start_time') || null;
  const end_time = formData.get('end_time') || null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase
    .from('shifts')
    .insert({ filial_id, staff_name, shift_date, start_time, end_time, created_by: user?.id });

  revalidatePath('/admin/smeny');
  return { error: error?.message ?? null };
}

export async function deleteShift(formData) {
  const id = formData.get('id');
  const supabase = await createClient();
  await supabase.from('shifts').delete().eq('id', id);
  revalidatePath('/admin/smeny');
}

export async function upsertFilial(formData) {
  const id = formData.get('id') || undefined;
  const name = formData.get('name');
  const slug = formData.get('slug');
  const address = formData.get('address');
  const phone = formData.get('phone');
  const opening_hours = formData.get('opening_hours');
  const is_active = formData.get('is_active') === 'on';

  const supabase = await createClient();
  const { error } = await supabase
    .from('filials')
    .upsert({ id, name, slug, address, phone, opening_hours, is_active });

  revalidatePath('/admin/filialy');
  revalidatePath('/dostavka');
  return { error: error?.message ?? null };
}

// Каталог на сайте статический — после правки надо явно сбросить кэш страниц,
// где этот товар показывается, иначе владелец сохранит цену и не увидит её на сайте.
function revalidateCatalog(slug) {
  revalidatePath('/admin/tseny');
  revalidatePath('/');
  revalidatePath('/katalog');
  revalidatePath('/8-marta');
  revalidatePath('/sitemap.xml');
  if (slug) revalidatePath(`/katalog/${slug}`);
}

export async function updatePromo(formData) {
  const id = formData.get('id');
  const slug = formData.get('slug');
  const patch = {
    title: formData.get('title'),
    body: formData.get('body'),
    price: formData.get('price'),
    was: formData.get('was') || null,
    tag: formData.get('tag') || null,
    category: formData.get('category') || null,
    featured: formData.get('featured') === 'on',
    is_active: formData.get('is_active') === 'on',
  };

  const supabase = await createClient();
  const { error } = await supabase.from('promos').update(patch).eq('id', id);

  revalidateCatalog(slug);
  return { error: error?.message ?? null };
}

export async function updateRosePrice(formData) {
  const id = formData.get('id');
  const price_40 = formData.get('price_40') || null;
  const price_70 = formData.get('price_70') || null;

  const supabase = await createClient();
  const { error } = await supabase.from('rose_prices').update({ price_40, price_70 }).eq('id', id);

  revalidateCatalog();
  return { error: error?.message ?? null };
}
