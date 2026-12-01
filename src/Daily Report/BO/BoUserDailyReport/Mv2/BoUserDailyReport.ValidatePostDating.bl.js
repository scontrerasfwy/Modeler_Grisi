"use strict";

///////////////////////////////////////////////////////////////////////////////////////////////
//                 IMPORTANT - DO NOT MODIFY AUTO-GENERATED CODE OR COMMENTS                 //
//Parts of this file are auto-generated and modifications to those sections will be          //
//overwritten. You are allowed to modify:                                                    //
// - the tags in the jsDoc as described in the corresponding section                         //
// - the function name and its parameters                                                    //
// - the function body between the insertion ranges                                          //
//         "Add your customizing javaScript code below / above"                              //
//                                                                                           //
// NOTE:                                                                                     //
// - If you have created PRE and POST functions, they will be executed in the same order     //
//   as before.                                                                              //
// - If you have created a REPLACE to override core function, only the REPLACE function will //
//   be executed. PRE and POST functions will be executed in the same order as before.       //
//                                                                                           //
// - For new customizations, you can directly modify this file. There is no need to use the  //
//   PRE, POST, and REPLACE functions.                                                       //
//                                                                                           //
///////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Use the following jsDoc tags to describe the BL function. Setting these tags will
 * change the runtime behavior in the mobile app. The values specified in the tags determine
 * the name of the contract file. The filename format is “@this . @function .bl.js”.
 * For example, LoVisit.BeforeLoadAsync.bl.js
 * -> function: Name of the businessLogic function.
 * -> this: The LO, BO, or LU object that this function belongs to (and it is part of the filename).
 * -> kind: Type of object this function belongs to. Most common value is "businessobject".
 * -> async: If declared as async then the function should return a promise.
 * -> param: List of parameters the function accepts. Make sure the parameters match the function signature.
 * -> module: Use CORE or CUSTOM. If you are a Salesforce client or an implementation partner, always use CUSTOM to enable a seamless release upgrade.
 * -> maxRuntime: Maximum time this function is allowed to run, takes integer value in ms. If the max time is exceeded, error is logged.
 * -> returns: Type and variable name in which the return value is stored.
 * @function validatePostDating
 * @this BoUserDailyReport
 * @kind TODO_ADD_BUSINESS_OBJECT_TYPE
 * @namespace CORE
 * @description Validated if the daily reports can be created for future dates depending on AllowPostdating setting
 * @param {messageCollector} messageCollector
 */
function validatePostDating(messageCollector) {
    var me = this;

    ///////////////////////////////////////////////////////////////////////////////////////////////
    //                                                                                           //
    //               Add your customizing javaScript code below.                                 //
    //                                                                                           //
    ///////////////////////////////////////////////////////////////////////////////////////////////

    var me = this;
    var newError;

    if (!Utils.isDefined(me.getDateFrom())) {
        newError = {
            "level": "error",
            "objectClass": "BoUserDailyReport",
            "messageID": "CasUsrDailyReportFillInAllValues"
        };

        messageCollector.add(newError);
    }

    if (me.getBoUserDocMeta().getAllowPostdating().toString() === "0" && Utils.isDefined(me.getDateFrom())) {

        var compareDate = Utils.createDateNow();

        compareDate.setHours(0);
        compareDate.setMinutes(0);
        compareDate.setSeconds(0);
        compareDate.setMilliseconds(0);

        var newReportDate = Utils.convertAnsiDate2Date(me.getDateFrom());

        newReportDate.setHours(0);
        newReportDate.setMinutes(0);
        newReportDate.setSeconds(0);
        newReportDate.setMilliseconds(0);

        if (newReportDate > compareDate) {
            newError = {
                "level": "error",
                "objectClass": "BoUserDailyReport",
                "messageID": "CasUsrDailyReportPostDatingNotAllowed"
            };

            messageCollector.add(newError);
        }
    }

    // CUSTOM GRISI: Validate Daily Report date limits for Sales Org 0003.
    var salesOrg = null;

    try {
        salesOrg = ApplicationContext.get("user").getBoUserSales().getSalesOrg();
    } catch (e) {
        salesOrg = null;
    }

    if (salesOrg === "0003") {

        // CUSTOM GRISI: Allow future start dates for Vacaciones and Incapacidad.
        var dailyReportDescription = String(me.getBoUserDocMeta().getType() || "").trim().toLowerCase();

        var allowFutureStartDate = dailyReportDescription === "vacaciones" || dailyReportDescription === "incapacidad";

        window['console']['log']("[GRISI][DAILY REPORT] Description: " + dailyReportDescription + " | Allow future start date: " + allowFutureStartDate);

        // Adds or subtracts business days, excluding Saturday and Sunday.
        var addBusinessDays = function(baseDate, businessDays) {
            var calculatedDate = Utils.createDateByMilliSec(baseDate.getTime());

            var direction = businessDays < 0 ? -1 : 1;
            var remainingDays = Math.abs(businessDays);

            while (remainingDays > 0) {
                calculatedDate.setDate(calculatedDate.getDate() + direction);

                if (calculatedDate.getDay() !== 0 && calculatedDate.getDay() !== 6) {
                    remainingDays--;
                }
            }

            return calculatedDate;
        };

        var today = Utils.createDateNow();
        today.setHours(0, 0, 0, 0);

        var minimumStartDate = addBusinessDays(today, -2);
        var maximumEndDate = addBusinessDays(today, 8);

        // CUSTOM GRISI: For Vacaciones and Incapacidad, calculate the maximum
        // end date from the selected start date instead of today.
        if (allowFutureStartDate && Utils.isDefined(me.getDateFrom()) && !Utils.isEmptyString(me.getDateFrom())) {

            var selectedStartDate = Utils.convertAnsiDate2Date(me.getDateFrom());
            selectedStartDate.setHours(0, 0, 0, 0);

            maximumEndDate = addBusinessDays(selectedStartDate, 8);
        }

        window['console']['log']("[GRISI][DAILY REPORT] Minimum start date: " + minimumStartDate + " | Maximum end date: " + maximumEndDate);

        // Start date cannot be earlier than two business days before today.
        if (Utils.isDefined(me.getDateFrom()) && !Utils.isEmptyString(me.getDateFrom())) {

            var reportStartDate = Utils.convertAnsiDate2Date(me.getDateFrom());
            reportStartDate.setHours(0, 0, 0, 0);

            if (reportStartDate.getTime() < minimumStartDate.getTime()) {

                newError = {
                    "level": "error",
                    "objectClass": "BoUserDailyReport",
                    "messageID": "CasUsrDailyReportStartDateOutOfRange"
                };

                messageCollector.add(newError);
            }
        }

        // End date cannot be later than 8 business days after today.
        // For Vacaciones and Incapacidad, the limit is calculated from the selected start date.
        if (Utils.isDefined(me.getEndDate()) && !Utils.isEmptyString(me.getEndDate())) {

            var reportEndDate = Utils.convertAnsiDate2Date(me.getEndDate());
            reportEndDate.setHours(0, 0, 0, 0);

            if (reportEndDate.getTime() > maximumEndDate.getTime()) {

                newError = {
                    "level": "error",
                    "objectClass": "BoUserDailyReport",
                    "messageID": "CasUsrDailyReportEndDateOutOfRange"
                };

                messageCollector.add(newError);
            }
        }

        // CUSTOM GRISI: End date cannot be earlier than start date.
        if (Utils.isDefined(me.getDateFrom()) && !Utils.isEmptyString(me.getDateFrom()) && Utils.isDefined(me.getEndDate()) && !Utils.isEmptyString(me.getEndDate())) {

            var reportStartDateForRange = Utils.convertAnsiDate2Date(me.getDateFrom());
            var reportEndDateForRange = Utils.convertAnsiDate2Date(me.getEndDate());

            reportStartDateForRange.setHours(0, 0, 0, 0);
            reportEndDateForRange.setHours(0, 0, 0, 0);

            if (reportEndDateForRange.getTime() < reportStartDateForRange.getTime()) {

                newError = {
                    "level": "error",
                    "objectClass": "BoUserDailyReport",
                    "messageID": "CasUsrDailyReportEndDateBeforeStartDate"
                };

                messageCollector.add(newError);
            }
        }

        // CUSTOM GRISI: Start date cannot be later than today,
        // except for Vacaciones and Incapacidad.
        if (!allowFutureStartDate && Utils.isDefined(me.getDateFrom()) && !Utils.isEmptyString(me.getDateFrom())) {

            var futureStartDate = Utils.convertAnsiDate2Date(me.getDateFrom());
            futureStartDate.setHours(0, 0, 0, 0);

            if (futureStartDate.getTime() > today.getTime()) {

                newError = {
                    "level": "error",
                    "objectClass": "BoUserDailyReport",
                    "messageID": "CasUsrDailyReportStartDateInFuture"
                };

                messageCollector.add(newError);
            }
        }
    }

    ///////////////////////////////////////////////////////////////////////////////////////////////
    //                                                                                           //
    //               Add your customizing javaScript code above.                                 //
    //                                                                                           //
    ///////////////////////////////////////////////////////////////////////////////////////////////
}