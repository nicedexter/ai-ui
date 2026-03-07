# Product Glossary

Key terms and concepts used across the Knowledge Hub. Reference this when encountering unfamiliar domain terminology.

## Product

| Term | Definition |
|------|-----------|
| **[Product Name]** | [Company Name]'s main product -- [describe your product here] |
| **WEB ([Web Frontend])** | The web frontend of [Product Name], built with [tech stack] |
| **APP ([Mobile App])** | The mobile companion app, built with [tech stack] |
| **LIB ([Shared Library])** | Shared library used by both WEB and APP |
| **HUB ([Support Hub])** | Support hub / administration interface |
| **BE (Backend)** | Backend services, built with [tech stack] |

## Swiss Healthcare

| Term | Definition |
|------|-----------|
| **Spitex** | Swiss home care organizations -- [describe primary customers here]. They provide nursing, therapeutic, and household support services at patients' homes. |
| **Residual financing (RF)** | The portion of home care costs covered by the canton or commune after insurance and patient contribution. Rates and rules vary significantly by canton. |
| **PaBe (Patientenbeteiligung)** | Patient participation -- the patient's own financial contribution to care costs. Regulated by federal law (KVG Art. 25a) with cantonal implementation differences. |
| **Mandate** | A care mandate defining the scope of services, debtor (who pays), prescriber (doctor), and service supplier (Spitex organization) for a patient. |
| **Charge item** | An individual billable unit of service. The fundamental building block of invoicing. |
| **Invoice** | A bill for services rendered, generated from charge items. Follows a lifecycle: created -> validated -> sent -> paid. |
| **Credit note** | A reversal or correction of a previously issued invoice. |
| **SOMED (Statistik der sozialmedizinischen Institutionen)** | Swiss federal statistics on medical institutions. Spitex organizations must submit annual reports. |
| **Canton** | Swiss administrative division (state). Each has its own healthcare regulations, residual financing rates, and reporting requirements. |

## Integrations

| Term | Definition |
|------|-----------|
| **Medidata** | Swiss healthcare data exchange platform. Used for electronic invoice transmission to health insurers. |
| **BillCare** | External billing service for electronic invoice transmission. Alternative to direct Medidata integration. |
| **Ärztekasse** | Swiss billing clearinghouse. PaBe XML exports follow their format specification. |
| **interRAI** | International Resident Assessment Instrument. Standardized clinical assessment tool used in home care to evaluate patient needs. |
| **NANDA** | North American Nursing Diagnosis Association. Classification system for nursing diagnoses used in clinical documentation. |
| **ICD (ICD-10)** | International Classification of Diseases. Standard coding system for medical diagnoses. |

## Data Concepts

| Term | Definition |
|------|-----------|
| **MRN** | Medical Record Number -- unique patient identifier |
| **Service list** | A list of all services provided to a patient, with duration, type, and billing information |
| **Invoiceable services** | Services that have been delivered and are eligible for invoicing |
| **Workflow rules** | Configurable business rules that govern visit documentation and service workflows |
| **Assessment form** | Digital forms for structured patient assessments (e.g., interRAI) |

## Hub Conventions

| Term | Definition |
|------|-----------|
| **Spec pipeline** | The standard workflow: Requirements -> Functional Spec -> Design -> Ticket Breakdown -> Validation Plan |
| **FS.N** | Functional Specification ticket number N. Ticket files are named `FS.N.COMPONENT_description.md` (e.g., `FS.3.WEB.update_ui.md`) |
| **VP** | Validation Plan -- test plans stored in `vp/` or `verification_plans/` folders |
| **[TICKET-ID]** | Ticket system identifier (e.g., TICKET-00001) |
| **[EPIC-ID]** | Epic/backlog item identifier (e.g., EPIC-001) |
