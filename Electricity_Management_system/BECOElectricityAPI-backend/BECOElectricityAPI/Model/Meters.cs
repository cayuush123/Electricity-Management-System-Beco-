namespace BECOElectricityAPI.Model
{
    public class Meter
    {
        public int MeterId { get; set; }
        public string MeterNumber { get; set; }
        public int CustomerId { get; set; }
        public DateTime InstallationDate { get; set; }
        public string Status { get; set; }
    }
}
