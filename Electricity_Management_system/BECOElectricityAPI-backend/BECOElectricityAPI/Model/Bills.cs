namespace BECOElectricityAPI.Model
{
    public class Bills
    {
        public int BillId { get; set; }
        public int CustomerId { get; set; }
        public int MeterId { get; set; }
        public int EmployeeId { get; set; }
        public int UnitsConsumed { get; set; }
        public decimal Amount { get; set; }
        public string BillMonth { get; set; }
        public DateTime DueDate { get; set; }
       
    }
}
