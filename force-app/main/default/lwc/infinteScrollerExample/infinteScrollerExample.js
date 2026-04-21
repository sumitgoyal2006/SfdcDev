import { LightningElement ,track} from 'lwc';
import getAccountlazyRecords from '@salesforce/apex/LightningApex.getAccountlazyRecords';

export default class InfinteScrollerExample extends LightningElement 
{
    @track accountList=[];
    limitSize=2;
    offsetSize=0;
    isLoading=false;
    hasMoreData=true;

    accountColums=[
        {label:'Account Name', fieldName:'Name'},   
        {label:'Account Phone', fieldName:'Phone'},
        {label:'Industry', fieldName:'Industry'},
        {label:'Annual Revenue', fieldName:'AnnualRevenue'},
    ];

    connectedCallback()
    {
        this.loadData();
    }

    loadData()
    {
        if(!this.hasMoreData)
        {
            return;
        }
        this.isLoading=true;
        getAccountlazyRecords({limitSize:this.limitSize, offsetSize:this.offsetSize})
        .then(result=>{
            if(result.length<this.limitSize)
            {
                this.hasMoreData=false;
            }
            this.accountList=[...this.accountList,...result];
            this.offsetSize=this.offsetSize+this.limitSize;
            this.isLoading=false;
        })
        .catch(error=>{
            console.error('Error fetching account records:', error);
            this.isLoading=false;
        });            
    }

    handleLoadMore(event)
    {
        event.target.isLoading=true;
        this.loadData();    
        event.target.isLoading=false;

    }
}