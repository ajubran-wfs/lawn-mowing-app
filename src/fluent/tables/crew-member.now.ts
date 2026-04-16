import {
    Table,
    StringColumn,
    BooleanColumn,
    ReferenceColumn,
    ChoiceColumn,
} from '@servicenow/sdk/core'

/**
 * Crew Member — an employee who performs lawn mowing jobs.
 * Linked to a sys_user record for authentication and notifications.
 */
export const x_1433234_lawnmow_crew_member = Table({
    name: 'x_1433234_lawnmow_crew_member',
    label: 'Crew Member',
    schema: {
        x_1433234_lawnmow_user: ReferenceColumn({
            label: 'User',
            reference: 'sys_user',
            mandatory: true,
        }),
        x_1433234_lawnmow_role: ChoiceColumn({
            label: 'Role',
            choices: {
                lead:      { label: 'Lead' },
                assistant: { label: 'Assistant' },
            },
            default: 'assistant',
        }),
        x_1433234_lawnmow_phone: StringColumn({
            label: 'Phone',
            maxLength: 40,
        }),
        x_1433234_lawnmow_available: BooleanColumn({
            label: 'Available',
        }),
        x_1433234_lawnmow_notes: StringColumn({
            label: 'Notes',
            maxLength: 500,
        }),
    },
})
