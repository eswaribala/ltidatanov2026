package com.ltm.bankingappv3.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class BankController {
    @GetMapping("/")

    public String loadHomePage(){
        return "index";
    }

    @GetMapping("/products")
    public String loadProducts(){
        return "products";
    }

}
