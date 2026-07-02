using BECOElectricityAPI.Data;
using BECOElectricityAPI.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace BECOElectricityAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MetersController : ControllerBase
    {
        private readonly DatabaseHelper _db;

        public MetersController(DatabaseHelper db)
        {
            _db = db;
        }

        // GET
        [HttpGet]
        public IActionResult GetMeters()
        {
            List<Meter> meters = new List<Meter>();

            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand("SELECT * FROM Meters", con);
                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    meters.Add(new Meter
                    {
                        MeterId = Convert.ToInt32(reader["MeterID"]),
                        MeterNumber = reader["MeterNumber"].ToString(),
                        CustomerId = Convert.ToInt32(reader["CustomerID"]),
                        InstallationDate = Convert.ToDateTime(reader["InstallationDate"]),
                        Status = reader["Status"].ToString()
                    });
                }
            }

            return Ok(meters);
        }

        // GET BY ID
        [HttpGet("{id}")]
        public IActionResult GetMeter(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "SELECT * FROM Meters WHERE MeterID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                SqlDataReader reader = cmd.ExecuteReader();

                if (reader.Read())
                {
                    Meter meter = new Meter
                    {
                        MeterId = Convert.ToInt32(reader["MeterID"]),
                        MeterNumber = reader["MeterNumber"].ToString(),
                        CustomerId = Convert.ToInt32(reader["CustomerID"]),
                        InstallationDate = Convert.ToDateTime(reader["InstallationDate"]),
                        Status = reader["Status"].ToString()
                    };

                    return Ok(meter);
                }
            }

            return NotFound();
        }

        // POST
        [HttpPost]
        public IActionResult AddMeter(Meter meter)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    @"INSERT INTO Meters
                    (MeterNumber, CustomerID, InstallationDate, Status)
                    VALUES
                    (@MeterNumber, @CustomerID, @InstallationDate, @Status)", con);

                cmd.Parameters.AddWithValue("@MeterNumber", meter.MeterNumber);
                cmd.Parameters.AddWithValue("@CustomerID", meter.CustomerId);
                cmd.Parameters.AddWithValue("@InstallationDate", meter.InstallationDate);
                cmd.Parameters.AddWithValue("@Status", meter.Status);

                cmd.ExecuteNonQuery();
            }

            return Ok("Meter Added Successfully");
        }

        // PUT
        [HttpPut("{id}")]
        public IActionResult UpdateMeter(int id, Meter meter)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    @"UPDATE Meters
                      SET MeterNumber=@MeterNumber,
                          CustomerID=@CustomerID,
                          InstallationDate=@InstallationDate,
                          Status=@Status
                      WHERE MeterID=@MeterID", con);

                cmd.Parameters.AddWithValue("@MeterID", id);
                cmd.Parameters.AddWithValue("@MeterNumber", meter.MeterNumber);
                cmd.Parameters.AddWithValue("@CustomerID", meter.CustomerId);
                cmd.Parameters.AddWithValue("@InstallationDate", meter.InstallationDate);
                cmd.Parameters.AddWithValue("@Status", meter.Status);

                cmd.ExecuteNonQuery();
            }

            return Ok("Meter Updated Successfully");
        }
        [HttpDelete("{id}")]
        public IActionResult DeleteMeter(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                // Marka hore Bills-ka la xiriira Meter-kan tirtir
                SqlCommand cmd1 = new SqlCommand(
                    "DELETE FROM Bills WHERE MeterID=@id", con);
                cmd1.Parameters.AddWithValue("@id", id);
                cmd1.ExecuteNonQuery();

                // Kadib Meter-ka tirtir
                SqlCommand cmd2 = new SqlCommand(
                    "DELETE FROM Meters WHERE MeterID=@id", con);
                cmd2.Parameters.AddWithValue("@id", id);

                int row = cmd2.ExecuteNonQuery();

                if (row > 0)
                    return Ok("Deleted Successfully");

                return NotFound();
            }
        

    }
    }
}
