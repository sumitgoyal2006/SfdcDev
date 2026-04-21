public with sharing class LightningApex {


    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountRecords(Integer limitSize,Integer offsetSize)
     {      
         List<Account> accList=[select Name,Phone,Type,Industry,AnnualRevenue from Account limit :limitSize offset :offsetSize];
         return accList;  

    }




    @AuraEnabled
    public static List<Account> getAccountList(){
       List<Account> accList=[select Id,Name from Account];
       return accList;
    }

    @AuraEnabled(cacheable=true)
    public static string getUserProfile(String userId)
    {
      User userDetail=[select Profile.Name from User where Id=:userId];
      return userDetail.Profile.Name;
    }


    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactRecords(String accId)
    {   
       System.debug('Account Id='+accId);
       try {
            List<Contact> conList=[select FirstName,LastName from Contact where AccountId=:accId];
            System.debug(conList);
           return conList;
        
       } catch (Exception ex) {
        System.debug(ex.getMessage());
        return null;
        
       }
       
       
    }

   
   @AuraEnabled
   public static void addAccount(String aName,String aPhone)
    {
        Account acc=new Account();
        acc.Name=aName;
        acc.Phone=aPhone;
        insert acc;
    }


    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountRecords()
    {      
        List<Account> accList=[select Name,Phone,Type,Industry,AnnualRevenue from Account];
        return accList;
    }

    @AuraEnabled
    public static List<Account> searchAccount(String aName)
    {
      String searchStr='%'+aName+'%';
      List<Account> accList=[select Name,Phone,Type,Industry,AnnualRevenue from Account where Name like :searchStr];
      return accList;
    }

 

}