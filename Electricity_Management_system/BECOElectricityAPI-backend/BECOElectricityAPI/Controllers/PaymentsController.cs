using BECOElectricityAPI.Data;
using BECOElectricityAPI.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace BECOElectricityAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController : ControllerBase
    {
        private readonly DatabaseHelper _db;

        public PaymentsController(DatabaseHelper db)
        {
            _db = db;
        }

        // GET ALL
        [HttpGet]
        public IActionResult GetPayments()
        {
            List<Payments> payments = new List<Payments>();

            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand("SELECT * FROM Payments", con);
                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    payments.Add(new Payments
                    {
                        PaymentId = Convert.ToInt32(reader["PaymentID"]),
                        BillId = Convert.ToInt32(reader["BillID"]),
                        Amount = Convert.ToDecimal(reader["Amount"]),
                        PaymentDate = Convert.ToDateTime(reader["PaymentDate"]),
                        PaymentMethod = reader["PaymentMethod"].ToString()
                    });
                }
            }

            return Ok(payments);
        }

        // GET BY ID
        [HttpGet("{id}")]
        public IActionResult GetPayment(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "SELECT * FROM Payments WHERE PaymentID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                SqlDataReader reader = cmd.ExecuteReader();

                if (reader.Read())
                {
                    Payments payment = new Payments
                    {
                        PaymentId = Convert.ToInt32(reader["PaymentID"]),
                        BillId = Convert.ToInt32(reader["BillID"]),
                        Amount = Convert.ToDecimal(reader["Amount"]),
                        PaymentDate = Convert.ToDateTime(reader["PaymentDate"]),
                        PaymentMethod = reader["PaymentMethod"].ToString()
                    };

                    return Ok(payment);
                }
            }

            return NotFound();
        }

        // POST
        [HttpPost]
        public IActionResult AddPayment(Payments payment)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                @"INSERT INTO Payments
        (BillID, Amount, PaymentDate, PaymentMethod)
        VALUES
        (@BillID, @Amount, @PaymentDate, @PaymentMethod)", con);

                cmd.Parameters.AddWithValue("@BillID", payment.BillId);
                cmd.Parameters.AddWithValue("@Amount", payment.Amount);
                cmd.Parameters.AddWithValue("@PaymentDate", payment.PaymentDate);
                cmd.Parameters.AddWithValue("@PaymentMethod", payment.PaymentMethod);

                cmd.ExecuteNonQuery();
            }

            return Ok("Payment Added Successfully");
        }

        // PUT
        [HttpPut("{id}")]
        public IActionResult UpdatePayment(int id, Payments payment)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                @"UPDATE Payments
                  SET BillID=@BillID,
                      Amount=@Amount,
                      PaymentDate=@PaymentDate,
                      PaymentMethod=@PaymentMethod
                  WHERE PaymentID=@PaymentID", con);

                cmd.Parameters.AddWithValue("@PaymentID", id);
                cmd.Parameters.AddWithValue("@BillID", payment.BillId);
                cmd.Parameters.AddWithValue("@Amount", payment.Amount);
                cmd.Parameters.AddWithValue("@PaymentDate", payment.PaymentDate);
                cmd.Parameters.AddWithValue("@PaymentMethod", payment.PaymentMethod);

                cmd.ExecuteNonQuery();
            }

            return Ok("Payment Updated Successfully");
        }

        // DELETE
        [HttpDelete("{id}")]
        public IActionResult DeletePayment(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "DELETE FROM Payments WHERE PaymentID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                cmd.ExecuteNonQuery();
            }

            return Ok("Payment Deleted Successfully");
        }
    }
}
