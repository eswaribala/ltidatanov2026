export class Customer{
    private customerId: number;
    private customerName: string;
    private dob: Date;
    private status: boolean;

    //constructor
    constructor(customerId: number, customerName: string, dob: Date, 
        status: boolean){
        this.customerId = customerId;
        this.customerName = customerName;
        this.dob = dob;
        this.status = status;
    }

    public getCustomerId(): number{
        return this.customerId;
    }

    public getCustomerName(): string{
        return this.customerName;
    }

    public getDob(): Date{
        return this.dob;
    }

    public getStatus(): boolean{
        return this.status;
    }
   
}