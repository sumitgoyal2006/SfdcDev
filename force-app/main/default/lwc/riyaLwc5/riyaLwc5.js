import { LightningElement,wire } from 'lwc';
import {subscribe,MessageContext} from 'lightning/messageService';
import salesChannel from '@salesforce/messageChannel/salesChannel__c';

export default class RiyaLwc5 extends LightningElement {

    subscription=null;  
    receivedMessage;

     @wire(MessageContext)messageContext;

     connectedCallback()
     {
        this.subscribeHandler();
     }

    subscribeHandler()
    {
        if(this.subscription)
        {
            return;
        }
        this.subscription=subscribe(this.messageContext,salesChannel,(message)=>this.handleMessage(message));
    }

    handleMessage(message)
    {
        this.receivedMessage=message.messageText;
    }

}