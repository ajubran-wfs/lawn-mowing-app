import {
    Table,
    StringColumn,
    ReferenceColumn,
    ChoiceColumn,
    DateTimeColumn,
    DecimalColumn,
} from '@servicenow/sdk/core'

/**
 * Job — a scheduled lawn mowing work order. Extends the platform `task` table.
 *
 * Inherited from task (no need to redeclare):
 *   - number          → auto-generated job number (e.g. TASK0001234)
 *   - short_description → one-line job summary
 *   - description     → replaces customer_notes
 *   - state           → Open / Work in Progress / Closed Complete / Cancelled
 *   - assigned_to     → sys_user; use for dispatcher/manager assignment
 *   - due_date        → replaces scheduled_date
 *   - work_notes      → crew field notes during the job
 *   - closed_at       → replaces completed_date
 */
export const x_1433234_lawnmow_job = Table({
    name: 'x_1433234_lawnmow_job',
    label: 'Job',
    extends: 'task',
    extensible: true,
    schema: {
        x_1433234_lawnmow_customer: ReferenceColumn({
            label: 'Customer',
            reference: 'x_1433234_lawnmow_customer',
            mandatory: true,
        }),
        x_1433234_lawnmow_service_type: ChoiceColumn({
            label: 'Service Type',
            choices: {
                basic_mow:      { label: 'Basic Mow' },
                mow_edge_blow:  { label: 'Mow, Edge & Blow' },
                full_service:   { label: 'Full Service (Mow, Edge, Blow, Trim)' },
                leaf_cleanup:   { label: 'Leaf Cleanup' },
                spring_cleanup: { label: 'Spring Cleanup' },
                other:          { label: 'Other' },
            },
            default: 'basic_mow',
        }),
        x_1433234_lawnmow_assigned_crew: ReferenceColumn({
            label: 'Assigned Crew Member',
            reference: 'x_1433234_lawnmow_crew_member',
        }),
        x_1433234_lawnmow_price: DecimalColumn({
            label: 'Price ($)',
        }),
        x_1433234_lawnmow_service_address: StringColumn({
            label: 'Service Address',
            maxLength: 255,
        }),
        x_1433234_lawnmow_lot_size: ChoiceColumn({
            label: 'Lot Size',
            choices: {
                small:  { label: 'Small (< 1/4 acre)' },
                medium: { label: 'Medium (1/4 – 1/2 acre)' },
                large:  { label: 'Large (1/2 – 1 acre)' },
                xlarge: { label: 'Extra Large (> 1 acre)' },
            },
        }),
        x_1433234_lawnmow_gate_code: StringColumn({
            label: 'Gate Code',
            maxLength: 20,
        }),
    },
})
