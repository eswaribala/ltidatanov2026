package com.ltm.models;

import lombok.Data;

import java.time.LocalDate;
@Data
public class Customer {
    private long customerId;
    private String customerName;
    private LocalDate dateOfBirth;
    private boolean status;

}
