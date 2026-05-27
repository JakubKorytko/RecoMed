# Local test credentials

Use these accounts after seeding the backend with mock data. Password is the same for every populated user.

## Password

Default (local dev):

```
password123
```

RecoMedAPI reads `MOCK_USER_PASSWORD` from `.env` when you run `./reco.sh populate` / `populate_mock_data`. If unset, the default above is used.

| Variable | Notes |
|----------|--------|
| `MOCK_USER_PASSWORD` | Applied when each mock user is **first created**. Staging: set a strong value before populate on a fresh DB. |
| `MOCK_USER_PASSWORD_FORCE` | When `true` on the API server, re-apply `MOCK_USER_PASSWORD` to existing seeded users on every populate (rotate password without wiping the DB). |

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
