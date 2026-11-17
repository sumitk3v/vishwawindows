# site-client/

Toolkit output goes here, one folder per audited domain:

```
site-client/
├── README.md              ← this file (the only thing tracked in git)
├── INDEX.md               ← auto-generated dashboard (gitignored)
└── <slug>/                ← e.g. example.com/
    ├── info.json
    ├── audits/            ← Markdown audits, one per run date
    │   └── YYYY-MM-DD-audit.md
    └── assets/            ← optional generated assets (schema/, llms.txt, etc.)
```

The folder is created by the toolkit on first run (typically through
`scripts/run_audit.py` which calls `scripts/client_paths.py` to resolve the
per-domain path). You don't need to create anything here manually.

## Why is this tracked but empty in the repo?

The directory itself is committed so anyone who clones the repo sees where
audit output will land. But every file inside is gitignored — audit reports
contain client data, scrape caches, and findings that should not be pushed
to a public repository.

If you want to version your own client data privately, remove the
`!/site-client/README.md` exception from `.gitignore` and use a private repo.
**Never push client data to a public repo.**

## Resolving paths programmatically

`scripts/client_paths.py paths <url>` returns the resolved per-domain folder.
Every skill that produces client output calls this helper first.
