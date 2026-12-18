create table public.products (
    id bigint generated always as identity primary key,
    name text not null,
    description text,
    price numeric(10, 2) not null check (price >= 0),
    image_url text,
    category text,
    stock integer not null default 0 check (stock >= 0),
    created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Anyone can read products"
    on public.products for select
    to anon, authenticated
    using (true);

insert into public.products (name, description, price, image_url, category, stock) values
    ('Dawn Bloom', 'A bright, joyful seasonal bouquet arranged with fresh blooms.', 55.00, '/src/assets/galleryFlower/Image.png', 'Bouquets', 10),
    ('Solstice Stems', 'A graceful mix of delicate stems in warm, natural tones.', 30.00, '/src/assets/galleryFlower/Image2.png', 'Bouquets', 10),
    ('Whisper Greens', 'A lush arrangement of layered greenery and soft textures.', 120.00, '/src/assets/galleryFlower/image3.png', 'Plants', 10),
    ('Clarity Petals', 'A fresh, airy bouquet with elegant seasonal petals.', 55.00, '/src/assets/galleryFlower/Image4.png', 'Bouquets', 10),
    ('River Stone', 'A calm, organic arrangement inspired by the colors of nature.', 30.00, '/src/assets/galleryFlower/Image5.png', 'Bouquets', 10),
    ('Moonlit Meadow', 'A full meadow-inspired arrangement for a thoughtful gift.', 120.00, '/src/assets/galleryFlower/Image6.png', 'Bouquets', 10),
    ('Ember Leaf', 'A rich arrangement with warm tones and sculptural foliage.', 55.00, '/src/assets/galleryFlower/Image7.png', 'Plants', 10),
    ('Skyline Bloom', 'A modern bouquet of fresh flowers with a light, airy feel.', 75.00, '/src/assets/galleryFlower/Image8.png', 'Bouquets', 10),
    ('Still Waters', 'A striking statement arrangement designed to bring calm.', 250.00, '/src/assets/galleryFlower/Image9.png', 'Gifts', 10);