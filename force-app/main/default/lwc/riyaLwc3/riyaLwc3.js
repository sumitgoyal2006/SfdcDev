import { LightningElement ,wire} from 'lwc';
import getContactRecords from '@salesforce/apex/LightningApex.getContactRecords';

export default class RiyaLwc3 extends LightningElement {

    accountId;
    contactRecords;
    contactColumns=[
        {label:'First Name',fieldName:'FirstName',type:'text'},
        {label:'Last Name',fieldName:'LastName',type:'text'}
    ];

    idChangeHandler(event)
    {
        this.accountId=event.target.value;      
                
    }


    @wire(getContactRecords,{accId:'$accountId'})wiredAccount({data,error})
    {
        if(data)
        {
            this.contactRecords=data;
            console.log('Wire Function Invoked for LWc3');
        }
        else if(error)
        {
            console.log(error);

        }
    }

    connectedCallback()
    {
        console.log('connected callbacl is called for LWC3');
    }

}