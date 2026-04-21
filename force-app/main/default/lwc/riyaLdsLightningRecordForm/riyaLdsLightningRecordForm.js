import { LightningElement,api,wire } from 'lwc';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import ANNUAL_REVENUE from '@salesforce/schema/Account.AnnualRevenue';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';

import addAccount from '@salesforce/apex/LightningApex.addAccount';

const FIELDS=[NAME_FIELD,PHONE_FIELD,ANNUAL_REVENUE,INDUSTRY_FIELD];
export default class RiyaLdsLightningRecordForm extends LightningElement {

    @api recordId;

    fields=[NAME_FIELD,PHONE_FIELD,ANNUAL_REVENUE,INDUSTRY_FIELD];
  
      

    connectedCallback()
    {
       addAccount();
    }
}