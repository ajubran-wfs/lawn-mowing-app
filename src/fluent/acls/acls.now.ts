import { ACL } from '@servicenow/sdk/core'

// ── Customer table ────────────────────────────────────────────────────────────

export const customerReadACL = ACL({
    $id: Now.ID['acl_customer_read'],
    name: 'x_1433234_lawnmow_customer',
    type: 'record',
    operation: 'read',
    roles: ['x_1433234_lawnmow.user', 'x_1433234_lawnmow.admin'],
})

export const customerWriteACL = ACL({
    $id: Now.ID['acl_customer_write'],
    name: 'x_1433234_lawnmow_customer',
    type: 'record',
    operation: 'write',
    roles: ['x_1433234_lawnmow.admin'],
})

export const customerCreateACL = ACL({
    $id: Now.ID['acl_customer_create'],
    name: 'x_1433234_lawnmow_customer',
    type: 'record',
    operation: 'create',
    roles: ['x_1433234_lawnmow.admin'],
})

// ── Job table ─────────────────────────────────────────────────────────────────

export const jobReadACL = ACL({
    $id: Now.ID['acl_job_read'],
    name: 'x_1433234_lawnmow_job',
    type: 'record',
    operation: 'read',
    roles: ['x_1433234_lawnmow.user', 'x_1433234_lawnmow.admin'],
})

export const jobWriteACL = ACL({
    $id: Now.ID['acl_job_write'],
    name: 'x_1433234_lawnmow_job',
    type: 'record',
    operation: 'write',
    roles: ['x_1433234_lawnmow.user', 'x_1433234_lawnmow.admin'],
})

export const jobCreateACL = ACL({
    $id: Now.ID['acl_job_create'],
    name: 'x_1433234_lawnmow_job',
    type: 'record',
    operation: 'create',
    roles: ['x_1433234_lawnmow.admin'],
})

// ── Crew Member table ─────────────────────────────────────────────────────────

export const crewReadACL = ACL({
    $id: Now.ID['acl_crew_read'],
    name: 'x_1433234_lawnmow_crew_member',
    type: 'record',
    operation: 'read',
    roles: ['x_1433234_lawnmow.user', 'x_1433234_lawnmow.admin'],
})

export const crewWriteACL = ACL({
    $id: Now.ID['acl_crew_write'],
    name: 'x_1433234_lawnmow_crew_member',
    type: 'record',
    operation: 'write',
    roles: ['x_1433234_lawnmow.admin'],
})
