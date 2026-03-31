# AquaFlow | Barangay Water Billing API Documentation
Base URL: http://localhost:5000/api

Table of Contents
- Residents
- Meter Readings
- Bills
- Payments
- Admins
- Reports

---

### Residents
Manage resident information and records.

**1. Get All Residents**
- **Endpoint:** GET `/residents`
- **Response:** Array of resident objects.

**2. Add New Resident**
- **Endpoint:** POST `/residents`
- **Body:**
  ```json
  {
    "first_name": "string",
    "last_name": "string",
    "middle_name": "string",
    "address": "string",
    "contact_number": "string",
    "meter_number": "string",
    "date_registered": "YYYY-MM-DD"
  }
  ```

**3. Update Resident**
- **Endpoint:** PUT `/residents/:id`
- **Body:** Same as POST (partial updates supported).

**4. Delete Resident**
- **Endpoint:** DELETE `/residents/:id`

---

### Meter Readings
Manage monthly water consumption readings.

**1. Get All Readings**
- **Endpoint:** GET `/readings`
- **Response:** Array of readings including associated resident data.

**2. Add New Reading & Generate Bill**
- **Endpoint:** POST `/readings`
- **Body:**
  ```json
  {
    "resident_id": number,
    "current_reading": number,
    "reading_date": "YYYY-MM-DD"
  }
  ```
- **Note:** Automatically calculates consumption based on previous reading and generates a new unpaid bill.

---

### Bills
Manage billing records.

**1. Get All Bills**
- **Endpoint:** GET `/bills`
- **Response:** Array of bills including meter reading and resident information.

---

### Payments
Manage water bill payments.

**1. Create New Payment**
- **Endpoint:** POST `/payments`
- **Body:**
  ```json
  {
    "bill_id": number,
    "amount_paid": number,
    "payment_method": "string",
    "received_by": "string"
  }
  ```
- **Note:** Updates the associated bill status to 'PAID' upon successful recording.

---

### Admins
Manage administrative user accounts.

**1. Get All Admins**
- **Endpoint:** GET `/admins`

**2. Add New Admin**
- **Endpoint:** POST `/admins`
- **Body:**
  ```json
  {
    "username": "string",
    "password": "string",
    "full_name": "string",
    "role": "string"
  }
  ```

**3. Update Admin**
- **Endpoint:** PUT `/admins/:id`
- **Body:** Same as POST.

**4. Delete Admin**
- **Endpoint:** DELETE `/admins/:id`

---

### Reports
System-wide statistics and summaries.

**1. Get Dashboard Summary**
- **Endpoint:** GET `/reports/summary`
- **Response:**
  ```json
  {
    "totalResidents": number,
    "totalBills": number,
    "paidBills": number,
    "unpaidBills": number,
    "totalRevenue": number
  }
  ```
