import { LightningElement,api,wire } from 'lwc';
import {getRecord,getFieldValue}  from 'lightning/uiRecordApi';
import {getRelatedListRecords } from 'lightning/uiRelatedListApi';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
const FIELDS=[NAME_FIELD,PHONE_FIELD];



export default class RiyalwcuiRecordApiGetRecordLWC extends LightningElement {

    @api recordId;
    name;
    phone;
    accountDetails;
    records;
    error;

     @wire(getRelatedListRecords, {
    parentRecordId: '$recordId',
    relatedListId: 'Contacts',
    fields: ['Contact.Name','Contact.Id'],
    sortBy: ['Contact.Name']
     })
     listInfo({ error, data }) {
    if (data) {
      this.records = data.records;
      this.error = undefined;
    } else if (error) {
      this.error = error;
      this.records = undefined;
    }
  }
 

    //get Account details
   /* @wire(getRecord,{recordId:"$recordId",fields:FIELDS})wiredaccount({error,data})
    {
        if(data)
        {
            this.accountDetails=data;
            this.name=this.accountDetails.fields.Name.value;
            this.phone=getFieldValue(this.accountDetail,PHONE_FIELD);

        }
        else if(error)
        {
            console.log(error);
        }
    }
    */






   /*

    get name()
    {
       return getFieldValue(this.wiredaccount.data, NAME_FIELD);
    }
    get phone()
    {
        return getFieldValue(this.wiredaccount.data, PHONE_FIELD);

    }

    */

        

}