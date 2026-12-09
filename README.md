# Science World Play
Powered by RK Physics.

## Setup
1. `cp .env.example .env` aur values bharo
2. `npm install`   (Prisma client apne aap generate hoga)
3. `npm run db:push`   (tables ban jayenge. Purana schema tha to reset ka poochega, test data hai to haan karo)
4. `npm run dev`

## Services
- **PostgreSQL**: Neon ya Supabase free database, `DATABASE_URL` me.
- **AUTH_SECRET**: `openssl rand -base64 32`
- **Bunny Stream** (bunny.net, 14 din ka free trial):
  1. Stream > Add Video Library banao.
  2. Library me API page se `Library ID` aur `API Key` lo.
  3. Delivery / CDN hostname (`vz-....b-cdn.net`) `BUNNY_CDN_HOSTNAME` me daalo.
  4. Library ki Security settings me apna domain allowed rakho, taaki koi aur site tumhari videos embed na kare.
  5. Library me Webhook URL set karo: `https://TUMHARA-DOMAIN/api/stream-webhook` (video ready hote hi status update hota hai). Webhook na bhi ho to channel ya watch page kholne par status khud sync ho jata hai.

## Limits
- Upload 10 GB tak, 50 MB ke chunks me (TUS). Network toot jaye to apne aap retry hota hai, par tab band karne par upload ruk jata hai.
- Adhura chhoda hua upload DB me Processing dikhta rahega. Cleanup job baad me.
- Search abhi Postgres `contains` se hai. Bada hone par Meilisearch/Typesense.
- Live streaming, History, Playlists, Watch later abhi nahi bane.
