global class MyBatchApex implements Database.Batchable<SObject>
{
 	private List<Id> recordIds;
    
    global MyBatchApex(List<Id> recordIds)
    {
        this.recordIds = recordIds;
    }
    
     global Database.QueryLocator start(Database.BatchableContext bc) {
        return Database.getQueryLocator(
            'SELECT Id, Name FROM Account WHERE Id IN :recordIds'
        );
    }
    
      global void execute(Database.BatchableContext bc, List<Account> scope) {
        for (Account acc : scope) 
        {
            acc.Description = 'Processed via LWC Batch';
        }
        update scope;
    }
    
    global void finish(Database.BatchableContext bc) {
        System.debug('Batch Completed');
    }
    
    
    

}