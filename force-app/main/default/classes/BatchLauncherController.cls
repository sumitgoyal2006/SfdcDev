public class BatchLauncherController
{
     @AuraEnabled
     public static Id startBatchProcess(List<Id> recordIds) {

        if (recordIds == null || recordIds.isEmpty()) {
            throw new AuraHandledException('No records selected');
        }

        MyBatchApex batch = new MyBatchApex(recordIds);
        Id jobId = Database.executeBatch(batch, 200);

        return jobId;
    }

}