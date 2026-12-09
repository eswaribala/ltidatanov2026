using System;
using System.Collections.Generic;
using System.Text;

namespace BankingAppV1.Models
{
    internal class Customer
    {
        public int CustomerId { get; set; }
        public string? CustomerName { get; set; }
        public DateOnly DOB { get; set; }
        public bool Status { get; set; }

        public override string ToString()
        {
            return $"CustomerId: {CustomerId}, " +
                $"CustomerName: {CustomerName}, " +
                $"DOB: {DOB}, Status: {Status}";
        }
    }
}
