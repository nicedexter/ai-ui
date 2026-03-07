# Product Context

Domain knowledge about [Product Name] and the [Company Name] product ecosystem. Reference this skill when answering product questions, writing specs, or onboarding new members.

## Company

**[Company Name]** builds [describe your company's product domain here]. The main product is **[Product Name]**.

## [Product Name]

A comprehensive platform for healthcare professionals providing care at home. It consists of two interfaces:

- **Web application (WEB)** -- full-featured desktop interface for back-office, clinical documentation, billing, and administration
- **Mobile app (APP)** -- touch-optimized companion for caregivers in the field: patient lookup, visit documentation, medication tracking

All data synchronizes between web and mobile.

For a detailed feature overview with screenshots, see `knowledge/product_overview/product_overview.md`.

### Core Modules

#### Patient Management
- Patient list with search and filters (name, DOB, status, MRN)
- Administrative info (insurance, billing, contacts, address with map)
- Care network (caregivers, organizations, power of attorney)

#### Clinical Documentation
- Dashboard with timeline, widgets, vitals, treatment goals
- Situation narrative (social, domestic, medical context)
- Past medical history, observations, treatment goals
- Documents repository, procedures, consultation reports
- Medical diagnoses (ICD codes), nursing diagnoses (NANDA codes)
- Allergies and intolerances
- Assessment forms (e.g., interRAI)
- Vitals tracking: weight, blood pressure, heart rate, SpO2, height, blood glucose, temperature

#### Medication Management
- Medication overview with schedules, warnings, interactions
- Medical prescriptions with status and validity tracking

#### Visit and Service Management
- Visit/contact logging with duration, services, observations
- Mandates (care mandates with status, type, debtor, prescriber)
- Services list (detailed service records with billing info)

#### Financial Management
- Invoiceable services tracking
- Invoice lifecycle: creation, validation, sending, payment
- Bulk actions: export (PDF, XLSX, XML), status updates, sending (Medidata, BillCare)
- Credit notes

#### Settings and Administration
- Organization settings, invoicing config (VAT, IBAN, templates)
- Digital signatures, workflow rules
- Residual financing configuration (cantonal)
- External integrations (interRAI, NANDA, BillCare, Medidata)
- Member/user management with roles

## Swiss Healthcare Billing Domain

### Key Concepts

| Term | Meaning |
|------|---------|
| **Residual financing (RF)** | The portion of home care costs covered by the canton/commune after insurance and patient contribution. Rates vary by canton. |
| **PaBe (Patientenbeteiligung)** | Patient participation -- the patient's own financial contribution to care costs. Regulated by federal law with cantonal variations. |
| **Spitex** | Swiss home care organizations (the primary customers of [Product Name]) |
| **Mandate** | A care mandate defining the scope, debtor, prescriber, and service supplier for a patient's care |
| **Charge item** | An individual billable service unit |
| **SOMED** | Swiss federal statistics on medical institutions -- Spitex organizations must report annually |
| **BillCare** | External billing service for electronic invoice transmission |
| **Medidata** | Swiss healthcare data exchange platform for electronic invoicing |
| **interRAI** | International assessment instrument used in home care |
| **NANDA** | Nursing diagnosis classification system |

### Cantonal Variations

Residual financing rates, rules, and reporting requirements differ by Swiss canton. The system currently handles:
- Zurich (ZH), Aargau (AG), Bern (BE), Lucerne (LU)
- Basel-Stadt (BS), Basel-Landschaft (BL)
- Schaffhausen (SH), St. Gallen (SG)

Each canton may have different rate structures, calculation precision rules, daily caps, and reporting formats.

## Architecture (High Level)

| Component | Stack | Code prefix |
|-----------|-------|-------------|
| Backend services | Java/Spring Boot | `BE` |
| Web frontend | React/TypeScript | `WEB` |
| Mobile app | React Native | `APP` |
| Shared library | TypeScript | `LIB` |
| Support hub | Web interface | `HUB` |

### Integration Points
- **Medidata** -- electronic invoice sending to Swiss insurers
- **BillCare** -- alternative billing transmission service
- **PaBe XML** -- patient participation export in structured XML (Ärztekasse format)
- **SOMED export** -- annual statistics reporting
- **interRAI** -- clinical assessment forms
- **NANDA** -- nursing diagnosis codes

## Related Hub Content

- Product overview with screenshots: `knowledge/product_overview/`
- All work (features, bugs, improvements): `projects/`
- Customer feedback: `knowledge/feedback/`
