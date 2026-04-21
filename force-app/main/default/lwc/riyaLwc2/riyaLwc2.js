import { LightningElement,wire } from 'lwc';
import getAccountRecords from '@salesforce/apex/LightningApex.getAccountRecords';

export default class RiyaLwc2 extends LightningElement 
{
    text;
    accountRecords;
    accountColumns=[
        {label:'Name',fieldName:'Name',type:'text'},
        {label:'Type',fieldName:'Type',type:'text'},
        {label:'Industry',fieldName:'Industry',type:'text'},
        {label:'Phone',fieldName:'Phone',type:'phone'},
        {label:'Annual Revenue',fieldName:'AnnualRevenue'}
    ];

    @wire(getAccountRecords)wiredAccount({data,error})
    {
        if(data)
        {
                this.accountRecords=data;
                console.log('Wire Callback is called for LWC2');
        }
        else if(error)
        {
            console.log(error);
        }
    }


    connectedCallback()
    {
        console.log('Connected Callback is called for LWC2');
    }

    
/*
    connectedCallback()
    {
        this.text='hello';  //set value to property
         getAccountRecords()  //apex class function
         .then(result=>{
             this.accountRecords=result;
         })
         .catch(error=>{
             console.log(error);
         });
         this.testFunction();  //call javascript function

    }
         */

    testFunction()
    {

    }

}