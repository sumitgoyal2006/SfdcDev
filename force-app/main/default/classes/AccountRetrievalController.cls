public class AccountRetrievalController 
{
    public class AccountRequest
    {
        @InvocableVariable
        public String dummy;   // Required only because InvocableMethod needs input
    }
    
    public class AccountRecord
    {
        @InvocableVariable public String name;
        @InvocableVariable public String type;
        @InvocableVariable public String industry;
        @InvocableVariable public String phone;
         @InvocableVariable public String website;
        @InvocableVariable public String rating;
        
        
        public AccountRecord(String name, String type, String industry, 
                             String phone,String website, String rating)
        {
            this.name = name;
            this.type = type;
            this.industry = industry;
            this.phone = phone; 
            this.website=website;    
            this.rating = rating;
        }
    }
    
    public class AvailableAccounts
    {
        public List<AccountRecord> accountOptions;
    }
    
    public class AccountResponse
    {
        @InvocableVariable
        public AvailableAccounts aAccountOptions;
    }
    
    
    @InvocableMethod(label='Retrieve Accounts' 
                     description='Fetch all Account records')
    public static List<AccountResponse> getAccounts(List<AccountRequest> req)
    {
        
        List<AccountResponse> responses = new List<AccountResponse>();
        AccountResponse res = new AccountResponse();
        res.aAccountOptions = new AvailableAccounts();
        res.aAccountOptions.accountOptions = new List<AccountRecord>();
        
        List<Account> listOfAccounts = [
            SELECT Name, Type, Industry, Phone, Website, Rating 
            FROM Account limit:5
        ];
        
        for(Account acc : listOfAccounts)
        {
            AccountRecord accConstruct = new AccountRecord(
                acc.Name,
                acc.Type,
                acc.Industry,
                acc.Phone,  
                acc.website,             
                acc.Rating
            );
            
            res.aAccountOptions.accountOptions.add(accConstruct);
        }
        
        responses.add(res);
        return responses;
    }
}