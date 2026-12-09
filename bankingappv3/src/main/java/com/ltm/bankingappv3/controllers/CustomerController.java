package com.ltm.bankingappv3.controllers;

import com.ltm.bankingappv3.exceptions.CustomerNameException;
import com.ltm.bankingappv3.models.Customer;
import jdk.jfr.StackTrace;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.regex.Pattern;

@RestController
public class CustomerController {
    private Customer customer;
    private Pattern  pattern;

    @GetMapping("/customers")
    public Customer getCustomers() {

        pattern=Pattern.compile("^[a-zA-Z]*$");
        customer = new Customer();
        String firstName="Parameswari2435353";
        try
        {
            if(pattern.matcher(firstName).matches()) {
                customer.setFirstName(firstName);
                customer.setLastName("Karl");
            }
            else
                throw new CustomerNameException("Customer name should not contain numbers or special characters");
        }
        catch (NullPointerException |CustomerNameException e){
         StackTraceElement[] stackTraces=  e.getStackTrace();
         for (StackTraceElement stackTraceElement : stackTraces) {
             System.out.println(stackTraceElement.getClassName());
             System.out.println(stackTraceElement.getMethodName());
             System.out.println(stackTraceElement.getLineNumber());
         }

        }
    return customer;

    }
}
