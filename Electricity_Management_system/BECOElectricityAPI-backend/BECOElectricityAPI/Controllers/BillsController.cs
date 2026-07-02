using BECOElectricityAPI.Data;
using BECOElectricityAPI.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace BECOElectricityAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BillsController : ControllerBase
    {
        private readonly DatabaseHelper _db;

        public BillsController(DatabaseHelper db)
        {
            _db = db;
        }

        // GET ALL
        [HttpGet]
        public IActionResult GetBills()
        {
            List<Bills> bills = new List<Bills>();

            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand("SELECT * FROM Bills", con);
                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    bills.Add(new Bills
                    {
                        BillId = Convert.ToInt32(reader["BillID"]),
                        CustomerId = Convert.ToInt32(reader["CustomerID"]),
                        MeterId = Convert.ToInt32(reader["MeterID"]),
                        EmployeeId = Convert.ToInt32(reader["EmployeeID"]),
                        UnitsConsumed = Convert.ToInt32(reader["UnitsConsumed"]),
                        Amount = Convert.ToDecimal(reader["Amount"]),
                        BillMonth = reader["BillMonth"].ToString(),
                        DueDate = Convert.ToDateTime(reader["DueDate"]),
                      
                    });
                
            }
            }

            return Ok(bills);
        }

        // GET BY ID
        [HttpGet("{id}")]
        public IActionResult GetBill(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "SELECT * FROM Bills WHERE BillID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                SqlDataReader reader = cmd.ExecuteReader();

                if (reader.Read())
                {
                    Bills bill = new Bills
                    {
                        BillId = Convert.ToInt32(reader["BillID"]),
                        CustomerId = Convert.ToInt32(reader["CustomerID"]),
                        MeterId = Convert.ToInt32(reader["MeterID"]),
                        EmployeeId = Convert.ToInt32(reader["EmployeeID"]),
                        UnitsConsumed = Convert.ToInt32(reader["UnitsConsumed"]),
                        Amount = Convert.ToDecimal(reader["Amount"]),
                        BillMonth = reader["BillMonth"].ToString(),
                        DueDate = Convert.ToDateTime(reader["DueDate"]),
                      
                    };

                    return Ok(bill);
                }
            }

            return NotFound();
        }

        // POST
        [HttpPost]
        public IActionResult AddBill(Bills bill)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(@"
            SqlCommand cmd = new SqlCommand(@""
              INSERT INTO Bills
              (CustomerId, MeterId, EmployeeId, UnitsConsumed, Amount, BillMonth, DueDate,)
                  VALUES
              (@CustomerId,@MeterId,@EmployeeId,@UnitsConsumed,@Amount,@BillMonth,@DueDate,", con);

                cmd.Parameters.AddWithValue("@CustomerId", bill.CustomerId);
                cmd.Parameters.AddWithValue("@MeterId", bill.MeterId);
                cmd.Parameters.AddWithValue("@EmployeeId", bill.EmployeeId);
                cmd.Parameters.AddWithValue("@UnitsConsumed", bill.UnitsConsumed);
                cmd.Parameters.AddWithValue("@Amount", bill.Amount);
                cmd.Parameters.AddWithValue("@BillMonth", bill.BillMonth);
                cmd.Parameters.AddWithValue("@DueDate", bill.DueDate);
             
                ;
                cmd.ExecuteNonQuery();
            }

            return Ok("Bill Added Successfully");
        }

        // PUT
        [HttpPut("{id}")]
        public IActionResult UpdateBill(int id, Bills bill)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(@"
             UPDATE Bills
                SET
             CustomerID=@CustomerID,
              MeterID=@MeterID,
             EmployeeID=@EmployeeID,
             UnitsConsumed=@UnitsConsumed,
                Amount=@Amount,
              BillMonth=@BillMonth,
            DueDate=@DueDate,
         
               WHERE BillID=@BillID
                   
                WHERE BillID=@BillID", con);

                cmd.Parameters.AddWithValue("@BillID", id);
                cmd.Parameters.AddWithValue("@CustomerID", bill.CustomerId);
                cmd.Parameters.AddWithValue("@MeterID", bill.MeterId);
                cmd.Parameters.AddWithValue("@EmployeeID", bill.EmployeeId);
                cmd.Parameters.AddWithValue("@UnitsConsumed", bill.UnitsConsumed);
                cmd.Parameters.AddWithValue("@Amount", bill.Amount);
                cmd.Parameters.AddWithValue("@BillMonth", bill.BillMonth);
                cmd.Parameters.AddWithValue("@DueDate", bill.DueDate);
              


                cmd.ExecuteNonQuery();
            }

            return Ok("Bill Updated Successfully");
        }

        // DELETE
        [HttpDelete("{id}")]
        public IActionResult DeleteBill(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                // Delete Payments first
                SqlCommand cmd1 = new SqlCommand(
                    "DELETE FROM Payments WHERE BillID=@BillID", con);

                cmd1.Parameters.AddWithValue("@BillID", id);
                cmd1.ExecuteNonQuery();

                // Then Delete Bill
                SqlCommand cmd2 = new SqlCommand(
                    "DELETE FROM Bills WHERE BillID=@BillID", con);

                cmd2.Parameters.AddWithValue("@BillID", id);
                cmd2.ExecuteNonQuery();
            }

            return Ok("Bill Deleted Successfully");
        }
    }
}
