# Backups

How the production data is backed up and brought back ([ADR-0134](../decisions/0134-back-up-production-to-encrypted-github-artifacts.md)). The Supabase Free plan has no backups of its own, and Pro's daily backups cover only the database, not the files in Storage.

## What is saved, and when

| Backup            | When                                                                      | What                                                                  | Artifact                              |
| ----------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------- |
| Before migrations | Every push to `main`, in the `database` job of `ci.yml`, before `db push` | The production database                                               | `database-before-migrations-<commit>` |
| Weekly            | Sundays at 04:17 UTC from `develop` (`production-backup.yml`), or by hand | The production database and every file of the `artwork-images` bucket | `production-backup-<run id>`          |
| Develop, by hand  | Run by hand with `environment: develop`                                   | The develop database and every file of its `artwork-images` bucket    | `develop-backup-<run id>`             |

Each artifact holds one file, `*.tar.gz.age`, kept for 30 days. The run first saves the database alone as `<environment>-database-<run id>`, so a failure while downloading the images still leaves a backup of the database; requests to Storage that answer 429 or 502 to 504 are tried again up to five times, waiting 2 to 32 seconds. The repository is public, so anyone signed in to GitHub can download an artifact; without the private key it is useless.

The database part has five files from `supabase db dump`: `roles.sql`, `schema.sql`, `data.sql` (every schema the platform does not manage, `auth` and `storage` included, so accounts and file records come back) and `history-schema.sql` with `history-data.sql` (the applied migrations). The weekly and the develop backup add `images/` with the files under their own paths.

A backup of develop is for bringing a learner's data from develop back into production after production was down, see [Merging an account back from develop](#merging-an-account-back-from-develop). The `develop` environment holds the same `BACKUP_AGE_RECIPIENT` as `production`, so one private key opens both.

## The key

The backups are encrypted with [`age`](https://github.com/FiloSottile/age) to a public key. The private key lives only with the owner, in the password manager, never in GitHub or the repository. CI downloads `age` from its release on GitHub, pinned to a version and checked against the SHA-256 in [`encrypt-backup.sh`](../../.github/scripts/encrypt-backup.sh), so a backup does not depend on the Ubuntu package servers (ATL-661); a new version means a new checksum there.

1. Install `age` and run `age-keygen -o study-atelier-backup.key`. It prints the public key, `age1…`.
2. GitHub, Settings, Environments, `production` and `develop`, Variables: add `BACKUP_AGE_RECIPIENT` with the public key.
3. Put the contents of `study-atelier-backup.key` in the password manager and delete the file.

Without the variable a release stops before migrating production, and the weekly backup fails. A lost private key makes every backup unreadable: make a new pair, replace the variable, and run the weekly backup by hand.

## Bringing a backup back

1. Download the artifact from the run (Actions, the run, Artifacts) or with `gh run download <run id>`.
2. Decrypt and unpack it, with the private key in a file only for this time:

   ```sh
   mkdir backup
   age --decrypt --identity study-atelier-backup.key production-backup.tar.gz.age | tar --extract --gzip --directory backup
   ```

3. Restore the database into an empty Supabase project (a new project, or the rehearsal stack below), with the connection string of that project:

   ```sh
   cd backup/database
   psql --single-transaction --variable ON_ERROR_STOP=1 \
     --file roles.sql --file schema.sql \
     --command 'SET session_replication_role = replica' --file data.sql \
     --command 'RESET session_replication_role' \
     --file history-schema.sql --file history-data.sql \
     --dbname "<connection string>"
   ```

   A database that already holds the schema cannot take `schema.sql`. To bring production back in place, Supabase support or a new project is the way, not a restore over the live database.

4. Put the images back with that project's URL and secret key:

   ```sh
   SUPABASE_URL=<project url> SUPABASE_SECRET_KEY=<secret key> node .github/scripts/copy-bucket.mjs upload backup/images
   ```

5. Sign in with an account from the backup and open the atelier: the artworks, their own images and the review counter are there.

6. Delete `backup/`, the artifact file and the key file.

## Rehearsal on a separate local stack

A rehearsal never touches the develop or production project, nor the local stack of the repository. It runs on a second local Supabase stack with its own name and ports:

```sh
mkdir rehearsal && cd rehearsal && supabase init
```

In `supabase/config.toml` set `project_id = "rehearsal"`, move the ports from `543xx` to `553xx`, and switch off `studio`, `realtime`, `analytics`, `edge_runtime`, `storage.vector` and `storage.s3_protocol`. Then `supabase start`, and run steps 3 to 5 with `postgresql://postgres:postgres@127.0.0.1:55322/postgres`, `http://127.0.0.1:55321` and the secret key `supabase start` prints. Finish with `supabase stop --no-backup` in that folder, which removes its data.

The steps were rehearsed this way on 2026-10-26 with a dump of a local database: the accounts, artworks, glossary, review history and migration history came back with the same counts, a seeded learner signed in and read only their own artworks, and images went up and down unchanged.

## Merging an account back from develop

When a learner kept working on develop while production was down, their work is merged back with `tools/account-merge/` ([ADR-0357](../decisions/0357-merge-an-account-back-from-develop-with-a-three-way-comparison.md)). Everything stays in the ignored `tmp/account-merge/`.

1. Unpack three backups into `base/`, `prod/` and `dev/`: the last backup of production before develop was restored, a fresh backup of production and a backup of develop taken after the learner stopped using it.
2. `node tools/account-merge/inventory.mjs tmp/account-merge` lists the accounts of each snapshot; the learner's id must be the same in production and develop.
3. `node tools/account-merge/summary.mjs tmp/account-merge <learner id>` sorts the learner's rows by the side that changed them and lists the conflicts for the owner. A conflict with no rule in `script.mjs` stops the next step.
4. `node tools/account-merge/script.mjs tmp/account-merge <learner id> tmp/account-merge/out` writes `merge.sql` and the new images; it stops when the merged rows break a unique index.
5. Rehearse on the separate local stack: restore `prod/` as `supabase_admin` (the stack without Realtime lacks a role `roles.sql` grants to) and without the `auth` and `storage` rows, whose columns follow the hosted Auth and Storage versions; run `merge.sql` as `postgres`; dump the data and check it with `node tools/account-merge/verify.mjs tmp/account-merge <learner id> <dump>`.
6. Take another backup of production and check that the learner's rows have not changed since step 1; then the owner uploads `out/images` with `copy-bucket.mjs upload` and runs `merge.sql` with `psql` on the session pooler, in the same sitting, before the daily image clean-up.

## The guarded clean-up

The unused images clean-up ([ADR-0090](../decisions/0090-clean-up-unused-images-daily-from-github-actions.md)) refuses to remove more than 100 files in one run: it lists them, removes nothing and fails. After checking the list, the owner runs the workflow by hand with "allow_mass_delete" ticked. The files of deleted accounts, whose folder names no existing user, are removed first and do not count towards the 100; when no user exists at all, none are listed.
