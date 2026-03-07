# Projects

All work lives here: features, bug fixes, improvements — organized by domain and feature.

```
projects/
└── {domain}/{feature}/     e.g., billing/invoice-export/
    ├── README.md           Project overview, status, scope, type (feature/bug/improvement)
    ├── requirements/       Requirements and functional specs
    ├── designs/            Technical design documents
    ├── tickets/            Implementation ticket breakdown (FS.N.COMPONENT_description.md)
    ├── vp/                 Validation/test plans
    └── meetings-notes/     Project-specific meeting notes
```

Use the `spec-feature` playbook to walk through the full pipeline, or the `project-setup` playbook to initialize a new project folder.
