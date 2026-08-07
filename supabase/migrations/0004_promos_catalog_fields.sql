-- Каталог переезжает из src/data/content.js в базу, чтобы правки цен в админке
-- сразу попадали на сайт. Таблица promos изначально описывала только «акции»,
-- поэтому ей не хватает полей, которые были у товара в коде.

alter table promos add column if not exists category text;
alter table promos add column if not exists featured boolean not null default false;
alter table promos add column if not exists details text[] not null default '{}';

-- Категория обязательна для фильтра каталога, но заполняем её сидом,
-- поэтому not null ставим отдельной командой после засева (см. scripts/seed-catalog.mjs).

create index if not exists promos_category_idx on promos (category) where is_active;
create index if not exists promos_featured_idx on promos (featured) where is_active;

-- Для идемпотентного сида нужен уникальный ключ: без него upsert по count_label падает.
alter table rose_prices drop constraint if exists rose_prices_count_label_key;
alter table rose_prices add constraint rose_prices_count_label_key unique (count_label);
