import { LightningElement ,api} from 'lwc';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import ANNUAL_REVENUE from '@salesforce/schema/Account.AnnualRevenue';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';


export default class RiyaLdsRecordViewFormCmp extends LightningElement {

    @api recordId;
    @api objectApiName;    
   
       name=NAME_FIELD;
       phone=PHONE_FIELD;
       annualRevenue=ANNUAL_REVENUE;
       industry=INDUSTRY_FIELD;

       submitHandler()
       {
            console.log('Operation Successfully');
       }

} 