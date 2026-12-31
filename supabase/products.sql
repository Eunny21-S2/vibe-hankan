-- 전체를 한 묶음으로 실행한다 (중간에 오류가 나면 아무것도 바뀌지 않는다)
begin;

-- 이미 있는 products 표를 지운다 (주의: Supabase 에서 직접 고친 내용도 함께 지워진다)
drop table if exists public.products;

-- 상품을 담을 products 표를 만든다 (sale_price 만 비워도 되고, stock 은 0 이상만 된다)
create table public.products (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null,
  sale_price integer,
  stock integer not null check (stock >= 0),
  image text not null,
  description text not null,
  is_new boolean not null,
  is_best boolean not null,
  sort_order integer not null
);

-- src/data/products.js 의 상품 24개를 적힌 순서대로 넣는다
insert into public.products
  (id, name, category, price, sale_price, stock, image, description, is_new, is_best, sort_order)
values
  ('storage-basket', '수납 바구니', '수납', 2000, null, 24, 'images/products/storage-basket.png', '흩어진 살림을 한곳에 모아 두기 좋은 바구니예요', false, false, 1),
  ('drawer-organizer', '서랍 정리함', '수납', 3000, null, 18, 'images/products/drawer-organizer.png', '서랍 속 작은 물건을 칸칸이 나눠 담아요', false, true, 2),
  ('folding-box', '접이식 수납함', '수납', 7000, 5000, 12, 'images/products/folding-box.png', '안 쓸 때는 접어서 좁은 방에도 부담 없어요', false, false, 3),
  ('hangers', '옷걸이 10개', '수납', 3000, 2000, 30, 'images/products/hangers.png', '옷장을 가지런하게 맞춰 주는 기본 옷걸이예요', false, false, 4),
  ('pouch', '정리 파우치', '수납', 1000, null, 15, 'images/products/pouch.png', '가방 속 자잘한 물건을 깔끔하게 모아 담아요', false, false, 5),
  ('cable-clip', '케이블 클립', '수납', 1000, null, 27, 'images/products/cable-clip.png', '책상 위 충전 케이블이 엉키지 않게 잡아 줘요', true, false, 6),
  ('mug', '머그컵', '주방', 3000, null, 20, 'images/products/mug.png', '아침 커피부터 밤에 마시는 차까지 매일 쓰기 좋아요', false, true, 7),
  ('spatula', '실리콘 주걱', '주방', 2000, null, 7, 'images/products/spatula.png', '볶고 덜어 낼 때 두루 쓰는 주걱이에요', false, false, 8),
  ('food-container', '밀폐용기 3종', '주방', 6000, 5000, 8, 'images/products/food-container.png', '남은 반찬과 식재료를 나눠 담기 좋아요', false, true, 9),
  ('scrubber', '수세미 3개', '주방', 1000, null, 29, 'images/products/scrubber.png', '설거지할 때 하나씩 꺼내 쓰는 수세미예요', false, false, 10),
  ('measuring-spoon', '계량스푼', '주방', 2000, null, 22, 'images/products/measuring-spoon.png', '요리가 처음이어도 양념을 맞추기 쉬워요', true, false, 11),
  ('glass-cup', '유리컵 2개', '주방', 3000, null, 13, 'images/products/glass-cup.png', '혼자 쓸 때도, 친구가 놀러 왔을 때도 좋아요', false, false, 12),
  ('toothbrush-holder', '칫솔꽂이', '욕실', 2000, null, 14, 'images/products/toothbrush-holder.png', '세면대 위 칫솔을 깔끔하게 세워 둬요', false, false, 13),
  ('shower-ball', '샤워볼', '욕실', 1000, null, 25, 'images/products/shower-ball.png', '퇴근 후 샤워 시간에 풍성한 거품을 내 줘요', false, false, 14),
  ('towel', '극세사 수건', '욕실', 4000, 3000, 26, 'images/products/towel.png', '세수와 샤워 후에 쓰기 좋은 부드러운 수건이에요', false, true, 15),
  ('bath-mat', '규조토 발매트', '욕실', 5000, null, 0, 'images/products/bath-mat.png', '욕실 앞에 두고 젖은 발을 디디는 매트예요', false, false, 16),
  ('dispenser', '디스펜서 용기', '욕실', 2000, null, 19, 'images/products/dispenser.png', '샴푸나 세제를 덜어 욕실을 깔끔하게 맞춰요', true, false, 17),
  ('non-slip-mat', '미끄럼방지 매트', '욕실', 3000, null, 3, 'images/products/non-slip-mat.png', '물기 있는 욕실 바닥에 깔아 두는 매트예요', false, false, 18),
  ('spring-note', '스프링 노트', '문구', 1000, null, 28, 'images/products/spring-note.png', '할 일과 가계부를 가볍게 적기 좋은 노트예요', false, false, 19),
  ('gel-pen', '젤펜 3색', '문구', 2000, null, 16, 'images/products/gel-pen.png', '세 가지 색으로 메모를 나눠 적어요', false, false, 20),
  ('sticky-notes', '포스트잇 세트', '문구', 1000, null, 23, 'images/products/sticky-notes.png', '잊기 쉬운 일을 적어 눈에 띄는 곳에 붙여요', false, false, 21),
  ('desk-calendar', '탁상 달력', '문구', 4000, 3000, 9, 'images/products/desk-calendar.png', '책상 위에 두고 한 달 일정을 한눈에 봐요', false, false, 22),
  ('pencil-holder', '연필꽂이', '문구', 2000, null, 17, 'images/products/pencil-holder.png', '굴러다니는 펜을 한곳에 꽂아 둬요', false, false, 23),
  ('masking-tape', '마스킹테이프 5종', '문구', 3000, null, 21, 'images/products/masking-tape.png', '라벨을 붙이거나 다이어리를 꾸밀 때 써요', true, false, 24);

-- RLS(줄마다 권한 규칙)를 켠다
alter table public.products enable row level security;

-- 누구나 상품을 '보기'만 할 수 있는 규칙을 만든다 (추가·수정·삭제 규칙은 없다)
create policy "누구나 상품 보기"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- 자동으로 붙었을 수 있는 권한을 먼저 모두 거둔다 (보기만 남기기 위해)
revoke all on table public.products from anon, authenticated;

-- Data API 에서 보기(select)만 할 수 있게 허락한다
grant select on table public.products to anon, authenticated;

commit;
