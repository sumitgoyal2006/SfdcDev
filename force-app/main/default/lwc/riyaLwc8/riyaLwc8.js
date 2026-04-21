import { LightningElement } from 'lwc';

export default class RiyaLwc8 extends LightningElement {

    constructor()
{
    super();
   // this.account='Riya';
    console.log('Constructor called from Child ');
   // console.log('Account is '+this.account);
   
}

connectedCallback()
{
    console.log('Connected Callback called from Child');
}

renderedCallback()
{
    console.log('Rendered Callback called from Child');
}

disconnectedCallback()
{
    console.log('Disconnected Callback called from Child');
}

}