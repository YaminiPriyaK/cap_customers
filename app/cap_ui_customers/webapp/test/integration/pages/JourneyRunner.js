sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ibm/trainings/sap/ux/capuicustomers/test/integration/pages/CustomersList",
	"ibm/trainings/sap/ux/capuicustomers/test/integration/pages/CustomersObjectPage"
], function (JourneyRunner, CustomersList, CustomersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ibm/trainings/sap/ux/capuicustomers') + '/test/flp.html#app-preview',
        pages: {
			onTheCustomersList: CustomersList,
			onTheCustomersObjectPage: CustomersObjectPage
        },
        async: true
    });

    return runner;
});

