import { LightningElement } from 'lwc';
import {createRecord}    from 'lightning/uiRecordApi';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';

export default class RiyaLwcUiRecordAPICreateRecordCmp extends LightningElement {

    name='';
    phone='';

    nameChangeHandler(event)
    {
            this.name=event.target.value;
    }

    phoneChangeHandler(event)
    {
        this.phone=event.target.value;
    }

    handleClick()
    {
        const fields = {};
         fields[NAME_FIELD.fieldApiName] = this.name;
          fields[PHONE_FIELD.fieldApiName] = this.phone;

          const recordInput={apiName:ACCOUNT_OBJECT.objectApiName,fields};
            createRecord(recordInput)
            .then(account=>{
                const evt=ShowToastEvent({
                    title:'Success Message',
                    message:'Account Added Successfully',
                    variant:'success'
                });
                this.dispatchEvent(evt);
            })
            .catch(error=>{
                const evt=ShowToastEvent({
                    title:'Failure Message',
                    message:'Failed to Create Account',
                    variant:'error'
                });
                this.dispatchEvent(evt);
            });
    }

}