import { action, Flow, wfa, trigger } from '@servicenow/sdk/automation'

/**
 * Job Status Notification Flow
 * Triggers when a Job record is updated. Sends an email notification to the
 * assigned crew member when a job is scheduled, and to the customer (via log)
 * when a job is completed.
 */
export const jobStatusNotificationFlow = Flow(
    {
        $id: Now.ID['job_status_notification_flow'],
        name: 'Job Status Notification',
        description: 'Notifies crew and logs completion when a lawn mowing job status changes',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['job_updated_trigger'] },
        {
            table_name: 'x_1433234_lawnmow_job',
            condition: 'x_1433234_lawnmow_statusCHANGES',
        }
    ),
    (params) => {
        // Branch: job was scheduled — notify assigned crew
        wfa.flowLogic.if(
            {
                $id: Now.ID['check_scheduled'],
                condition: `${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_status, 'string')}=scheduled`,
            },
            () => {
                wfa.action(
                    action.core.log,
                    { $id: Now.ID['log_job_scheduled'] },
                    {
                        log_level: 'info',
                        log_message: `Job scheduled for customer: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_customer.getDisplayValue(), 'string')} on ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_scheduled_date, 'string')}`,
                    }
                )

                wfa.action(
                    action.core.sendEmail,
                    { $id: Now.ID['notify_crew_scheduled'] },
                    {
                        to: wfa.dataPill(params.trigger.current.x_1433234_lawnmow_assigned_crew.x_1433234_lawnmow_user.email, 'string'),
                        subject: `New Job Assigned - ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_customer.getDisplayValue(), 'string')}`,
                        body: `You have been assigned a lawn mowing job.\n\nCustomer: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_customer.getDisplayValue(), 'string')}\nAddress: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_customer_address, 'string')}\nScheduled: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_scheduled_date, 'string')}\nService: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_service_type, 'string')}\n\nSpecial Instructions: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_customer_notes, 'string')}`,
                    }
                )
            }
        )

        // Branch: job completed — log and update completed date
        wfa.flowLogic.elseIf(
            {
                $id: Now.ID['check_completed'],
                condition: `${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_status, 'string')}=completed`,
            },
            () => {
                wfa.action(
                    action.core.log,
                    { $id: Now.ID['log_job_completed'] },
                    {
                        log_level: 'info',
                        log_message: `Job completed for customer: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_customer.getDisplayValue(), 'string')}`,
                    }
                )
            }
        )

        // Branch: job cancelled — log cancellation
        wfa.flowLogic.else(
            { $id: Now.ID['else_status_change'] },
            () => {
                wfa.action(
                    action.core.log,
                    { $id: Now.ID['log_status_change'] },
                    {
                        log_level: 'info',
                        log_message: `Job status changed to: ${wfa.dataPill(params.trigger.current.x_1433234_lawnmow_status, 'string')} for job ${wfa.dataPill(params.trigger.current.sys_id, 'string')}`,
                    }
                )
            }
        )
    }
)
