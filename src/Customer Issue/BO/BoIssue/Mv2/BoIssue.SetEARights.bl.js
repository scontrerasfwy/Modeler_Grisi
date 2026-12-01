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
 * -> extends: Base class of the LO, BO, and LU objects that this function belongs to.
 * -> maxRuntime: Maximum time this function is allowed to run, takes integer value in ms. If the max time is exceeded, error is logged.
 * -> returns: Type and variable name in which the return value is stored.
 * @function setEARights
 * @this BoIssue
 * @kind TODO_ADD_BUSINESS_OBJECT_TYPE
 * @namespace CORE
 */
function setEARights(){
    var me = this;
    ///////////////////////////////////////////////////////////////////////////////////////////////
    //                                                                                           //
    //               Add your customizing javaScript code below.                                 //
    //                                                                                           //
    ///////////////////////////////////////////////////////////////////////////////////////////////

    var acl = me.getACL();
    var userPKey = ApplicationContext.get('user').getPKey();
    var customerManagementInfoLookup = me.getLuCustomerManagementInfo();
    var ownerLookup = me.getLuOwner();
    var luResponsibleLookup = me.getLuResponsible();
    var luInitiatorLookup = me.getLuInitiator();
    var lboIssueNoteLookup = me.getBoIssueNote();

    var readOnlyBySubstitution = "0";
    var substitutedIssue = "0";


    var ownerLookupAcl = ownerLookup.getACL();
    var luResponsibleLookupAcl= luResponsibleLookup.getACL();
    var luInitiatorLookupAcl = luInitiatorLookup.getACL();
    var lboIssueNoteLookupAcl = lboIssueNoteLookup.getACL();

    // if (me.getBoSvcRequestMeta().getId() == "Solicitud de baja") {
    //   acl.removeRight(AclObjectType.PROPERTY, "classification", AclPermission.VISIBLE);
    //   acl.removeRight(AclObjectType.PROPERTY, "initiationDate", AclPermission.VISIBLE);
    //   acl.removeRight(AclObjectType.PROPERTY, "dueDate", AclPermission.VISIBLE);
    //   acl.removeRight(AclObjectType.PROPERTY, "priority", AclPermission.VISIBLE);
    //   acl.removeRight(AclObjectType.PROPERTY, "phaseCustomerTask", AclPermission.VISIBLE);
    //   acl.removeRight(AclObjectType.PROPERTY, "issuePhase", AclPermission.VISIBLE);
    //   luResponsibleLookupAcl.removeRight(AclObjectType.PROPERTY, "name", AclPermission.VISIBLE);
    //   luInitiatorLookupAcl.removeRight(AclObjectType.PROPERTY, "name", AclPermission.VISIBLE);
    //   ownerLookupAcl.removeRight(AclObjectType.PROPERTY, "name", AclPermission.VISIBLE);
    //   lboIssueNoteLookupAcl.removeRight(AclObjectType.PROPERTY, "text", AclPermission.VISIBLE);
    // }else if(me.getBoSvcRequestMeta().getId() == "Customer Task (Personal)") {
    //   acl.removeRight(AclObjectType.PROPERTY, "motivoBaja", AclPermission.VISIBLE);
    // }

      
    var taskType = me.getBoSvcRequestMeta().getId();
    var salesOrg = null;

    try {
      salesOrg = ApplicationContext.get('user')
                  .getBoUserSales()
                  .getSalesOrg();
    } catch (e) {
      salesOrg = null;
    }

    window['console']['log']('SC LOG TASK TYPE : ', taskType);
    window['console']['log']('SC LOG SALES ORG : ', salesOrg);

     /* CUSTOM GRISI: Classification and Priority are not shown for Sales Org 0003. */
    if (salesOrg == "0003") {
      acl.removeRight(AclObjectType.PROPERTY, "classification", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "priority", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "dueDate", AclPermission.EDIT);
    }

    var contestFields = [
      "generalInformationContest",
      "brandContest",
      "retailChainContest",
      "productUPCContest",
      "productGroupContest",
      "typeOffersContest",
      "nonExecutionReasonContest"
    ];

    var offerFields = [
      "generalInformationOffer",
      "offerName",
      "offerType",
      "chainStoreOffer",
      "offerBrand",
      "groupOfItemsOffer",
      "productUPCOffer",
      "nonExecutionReasonOffer"
    ];

    var inventoryFields = [
      "activityInventory",
      "groupAssig",
      "brandProduct2",
      "assigProduct2",
      "inventoryTaking",
      "reasonNotTakInventory"
    ];

    var allValidationFields = contestFields
      .concat(offerFields)
      .concat(inventoryFields)
      .concat(["activityResolved"]);

    var i;

   if (salesOrg != "0003") {
      for (i = 0; i < allValidationFields.length; i++) {
        acl.removeRight(AclObjectType.PROPERTY, allValidationFields[i], AclPermission.VISIBLE);
      }
      } else if (taskType == "🔎Validación de Concurso") {
        for (i = 0; i < offerFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, offerFields[i], AclPermission.VISIBLE);
        }

        for (i = 0; i < inventoryFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, inventoryFields[i], AclPermission.VISIBLE);
        }
      } else if (taskType == "🔴Colocación de oferta") {
        for (i = 0; i < contestFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, contestFields[i], AclPermission.VISIBLE);
        }

        for (i = 0; i < inventoryFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, inventoryFields[i], AclPermission.VISIBLE);
        }
      } else if (taskType == "📝Validación de Inventario") {
        for (i = 0; i < contestFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, contestFields[i], AclPermission.VISIBLE);
        }

        for (i = 0; i < offerFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, offerFields[i], AclPermission.VISIBLE);
        }
      } else {
        for (i = 0; i < allValidationFields.length; i++) {
          acl.removeRight(AclObjectType.PROPERTY, allValidationFields[i], AclPermission.VISIBLE);
        }
      }


    /* Solicitud de baja */
    if (taskType == "Solicitud de baja") {
      acl.removeRight(AclObjectType.PROPERTY, "classification", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "initiationDate", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "dueDate", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "priority", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "phaseCustomerTask", AclPermission.VISIBLE);
      acl.removeRight(AclObjectType.PROPERTY, "issuePhase", AclPermission.VISIBLE);

      luResponsibleLookupAcl.removeRight(AclObjectType.PROPERTY, "name", AclPermission.VISIBLE);
      luInitiatorLookupAcl.removeRight(AclObjectType.PROPERTY, "name", AclPermission.VISIBLE);
      ownerLookupAcl.removeRight(AclObjectType.PROPERTY, "name", AclPermission.VISIBLE);
      lboIssueNoteLookupAcl.removeRight(AclObjectType.PROPERTY, "text", AclPermission.VISIBLE);
    } else {
      acl.removeRight(AclObjectType.PROPERTY, "motivoBaja", AclPermission.VISIBLE);
    }


    /* Nuevas validaciones exclusivas de Sales Org 0003 */
    // if (salesOrg != "0003") {
    //   hideIssueProperties(allValidationFields);
    // } else if (taskType == "Validación de Concurso") {
    //   hideIssueProperties(offerFields);
    //   hideIssueProperties(inventoryFields);
    // } else if (taskType == "Validación de Ofertas") {
    //   hideIssueProperties(contestFields);
    //   hideIssueProperties(inventoryFields);
    // } else if (taskType == "Validación de Inventario") {
    //   hideIssueProperties(contestFields);
    //   hideIssueProperties(offerFields);
    // } else {
    //   hideIssueProperties(allValidationFields);
    // }


    if (Utils.isDefined(customerManagementInfoLookup)) {

      // Hide substitution information if no substitution is active
      if ((customerManagementInfoLookup.getIsSubstituted() == "0") && (customerManagementInfoLookup.getHasSubstitute() == "0")
          || ((me.getResponsiblePKey() == userPKey) && (customerManagementInfoLookup.getHasSubstitute() == "0"))
          || ((customerManagementInfoLookup.getIsSubstituted() == "1") && (me.getResponsiblePKey() != customerManagementInfoLookup.getSubstitutedUsrMainPKey()) )) {

        var aclLuCustomerManagementInfo = customerManagementInfoLookup.getACL();
        aclLuCustomerManagementInfo.removeRight(AclObjectType.PROPERTY, "combinedSubstitutedName", AclPermission.VISIBLE);
        aclLuCustomerManagementInfo.removeRight(AclObjectType.PROPERTY, "combinedSubstituteName", AclPermission.VISIBLE);
      }

      // Set edit rights based on substitution
      // a) Substituted user looses edit rights during an active substitution
      if (customerManagementInfoLookup.getHasSubstitute() == "1") {
        substitutedIssue = "1";

        if ((me.getResponsiblePKey() === customerManagementInfoLookup.getReferenceUsrMainPKey()) && (customerManagementInfoLookup.getHasSubstituteInLeadFollowUpTime() === "0")) {
          readOnlyBySubstitution = "1";
        }
      }

      // b) Substitute gets edit rights during active substitution
      if (customerManagementInfoLookup.getIsSubstituted() == "1") {
        substitutedIssue = "1";

        // If in lead or followup time - no edit rights for substiute
        if ((me.getResponsiblePKey() !== customerManagementInfoLookup.getReferenceUsrMainPKey()) && (customerManagementInfoLookup.getSubstitutedInLeadFollowUpTime() == "1")) {
          readOnlyBySubstitution = "1";
        }
      }
    }

    window['console']['log']('[GRISI][ISSUE][ACL] Usuario:', userPKey, 'Responsable:', me.getResponsiblePKey(), 'Estado:',
    me.getIssuePhase(), 'ReadOnlySubstitution:', readOnlyBySubstitution, 'SubstitutedIssue:', substitutedIssue);

    if (me.getIssuePhase().toLowerCase() === "closed" || me.getIssuePhase().toLowerCase() === "cancelled"
        || readOnlyBySubstitution == "1"
        || ((readOnlyBySubstitution === "0") && (substitutedIssue == "0") && (me.getResponsiblePKey()  != userPKey))) {

      // Issue fields should not be editable.
      acl.removeRight(AclObjectType.OBJECT, "BoIssue", AclPermission.EDIT);

      //Issue Note should also be not editable
      if(Utils.isDefined( me.getBoIssueNote())) {
        acl = me.getBoIssueNote().getACL();
        acl.removeRight(AclObjectType.OBJECT, "BoIssueNote", AclPermission.EDIT);
      }
    }
    else {
      acl.setAce({
        "objectType" : AclObjectType.OBJECT,
        "objectName" : "BoIssue",
        "rights" : AclPermission.ALL,
        "grant" : true
      });
    }


   // GRISI: Validar perfil del usuario para permisos de Customer Task.
    // La lista LoIssueAttachments se administra por separado.

    var currentUser = ApplicationContext.get("user");
    var currentUserProfileName = "";

    if (currentUser && typeof currentUser.getProfileName === "function") {
        currentUserProfileName = currentUser.getProfileName() || "";
    }

    // var isGrisiSupervisor =
    //     String(currentUserProfileName).trim() === "GRISI_Supervisor";
    var isGrisiSupervisor = false;

    window['console']['log'](
        '[GRISI][ISSUE][PROFILE] Perfil:',
        currentUserProfileName,
        '| Supervisor:',
        isGrisiSupervisor
    );

    if (isGrisiSupervisor) {

        // Restringir edición del Customer Task.
        // me.getACL().removeRight(
        //     AclObjectType.OBJECT,
        //     "BoIssue",
        //     AclPermission.EDIT
        // );

      

        // window['console']['log'](
        //     '[GRISI][ISSUE][ACL] Supervisor: edición de Customer Task restringida'
        // );

     // CUSTOM GRISI: El supervisor siempre puede abrir el PDF/archivos de los attachments,
        // aunque no sea el responsable del Customer Task. El borrado y la captura de archivos
        // siguen controlados por LoIssueAttachmentsContextMenu y checkButtonVisibility.
        // La lista es LoadOnDemand: si aún no existe, loadOnDemand vuelve a llamar setEARights.
        var loIssueAttachmentsForAcl = me.getLoIssueAttachments();
 
        if (Utils.isDefined(loIssueAttachmentsForAcl)) {
            loIssueAttachmentsForAcl.getACL().setAce({
                "objectType" : AclObjectType.OBJECT,
                "objectName" : "LoIssueAttachments",
                "rights" : AclPermission.ALL,
                "grant" : true
            });
 
            window['console']['log'](
                '[GRISI][ISSUE][ACL] Supervisor: apertura de attachments habilitada'
            );
        }




    }

    ///////////////////////////////////////////////////////////////////////////////////////////////
    //                                                                                           //
    //               Add your customizing javaScript code above.                                 //
    //                                                                                           //
    ///////////////////////////////////////////////////////////////////////////////////////////////


}