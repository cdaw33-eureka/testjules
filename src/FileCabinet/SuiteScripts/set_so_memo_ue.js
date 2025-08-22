/**
 * @NApiVersion 2.x
 * @NScriptType UserEventScript
 * @NModuleScope SameAccount
 */
define(['N/record'],

function(record) {

    /**
     * Function definition to be triggered before record is submitted.
     *
     * @param {Object} scriptContext
     * @param {Record} scriptContext.newRecord - New record
     * @param {Record} scriptContext.oldRecord - Old record
     * @param {string} scriptContext.type - Trigger type
     * @Since 2015.2
     */
    function beforeSubmit(scriptContext) {
        if (scriptContext.type === scriptContext.UserEventType.CREATE) {
            var newRecord = scriptContext.newRecord;
            var today = new Date();
            var formattedDate = (today.getMonth() + 1) + '/' + today.getDate() + '/' + today.getFullYear();
            newRecord.setValue({
                fieldId: 'memo',
                value: formattedDate
            });
        }
    }

    return {
        beforeSubmit: beforeSubmit
    };

});
