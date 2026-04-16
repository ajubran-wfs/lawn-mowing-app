import {
    Table,
    StringColumn,
    BooleanColumn,
} from '@servicenow/sdk/core'

/**
 * Customer — individual or business that books lawn mowing services.
 */
export const x_1433234_lawnmow_customer = Table({
    name: 'x_1433234_lawnmow_customer',
    label: 'Customer',
    schema: {
        x_1433234_lawnmow_first_name: StringColumn({
            label: 'First Name',
            maxLength: 100,
            mandatory: true,
        }),
        x_1433234_lawnmow_last_name: StringColumn({
            label: 'Last Name',
            maxLength: 100,
            mandatory: true,
        }),
        x_1433234_lawnmow_phone: StringColumn({
            label: 'Phone',
            maxLength: 40,
        }),
        x_1433234_lawnmow_email: StringColumn({
            label: 'Email',
            maxLength: 255,
        }),
        x_1433234_lawnmow_address: StringColumn({
            label: 'Street Address',
            maxLength: 255,
        }),
        x_1433234_lawnmow_city: StringColumn({
            label: 'City',
            maxLength: 100,
        }),
        x_1433234_lawnmow_state: StringColumn({
            label: 'State',
            maxLength: 50,
        }),
        x_1433234_lawnmow_zip: StringColumn({
            label: 'ZIP Code',
            maxLength: 20,
        }),
        x_1433234_lawnmow_notes: StringColumn({
            label: 'Notes',
            maxLength: 1000,
        }),
        x_1433234_lawnmow_active: BooleanColumn({
            label: 'Active',
        }),
    },
})
