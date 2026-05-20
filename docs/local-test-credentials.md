# Local test credentials

Use these accounts after seeding the backend with mock data. Password is the same for every populated user.

## Password

```
password123
```

Password is set when mock users are seeded (refer to **RecoMedAPI** docs).

## Prerequisites

1. **RecoMedAPI** running locally with the database seeded for mock users (refer to **RecoMedAPI** docs).
2. Client pointed at that API ([connecting-to-backend.md](connecting-to-backend.md)).

## Useful accounts

| Username | Role | Use for testing |
|----------|------|-----------------|
| `admin.reco` | `admin` | Moderation panel, role changes, full access |
| `mod.patel` | `moderator` | Reports queue, bans (no role management) |
| `sarah.chen` | `specialist` | Cases, recommendations, cardiology |
| `michael.roberts` | `physician` | General physician flows |
| `emily.watson` | `specialist` | Oncology cases |
| `james.park` | `resident` | Resident permissions, case create |
| `david.kim` | `specialist` | Pediatrics |
| `banned.harper` | `physician` (banned) | Login should fail with account banned |
| `temp.banned.lee` | `resident` (temp ban) | Temporary suspension behavior |

All populated clinical users have **complete profiles** unless the seed data says otherwise - you should reach the main tabs after login without `/auth/complete-profile`.

## Login in the app

1. Open `auth/login`.
2. Username: e.g. `sarah.chen`
3. Password: `password123`

Or register a new user via `auth/register` (you will be sent through profile completion if required).

## Create your own admin

If mock users were not seeded, create an admin user per **RecoMedAPI** docs.

## Security note

These credentials are for **local development only**. Never use `password123` or seed scripts in production.
