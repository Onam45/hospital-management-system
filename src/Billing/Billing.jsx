import React, { useState } from "react";
import "./Billing.css";

function Billing() {
  const [billForm, setBillForm] = useState({ patientName: "", doctorName: "", consultationFee: "", medicineCharges: "", otherCharges: "", paymentMethod: "Cash" });
  const [bills, setBills] = useState([
    {
      id: "INV-001", patientName: "Rohan Kulkarni", doctorName: "Dr. Vikram Shah", date: "2026-09-27",
      amount: 1200, paymentMethod: "Cash", status: "Paid"
    },
    {
      id: "INV-002", patientName: "Sunita Deshmukh", doctorName: "Dr. Anjali Rao", date: "2026-09-27",
      amount: 800, paymentMethod: "UPI", status: "Paid"
    }
  ]);
  const [generatedBill, setGeneratedBill] = useState(null);
  const handleChange = (e) => {
    setBillForm({
      ...billForm, [e.target.name]: e.target.value
    });
  };
  const calculateTotal = () => {
    const consultation = Number(billForm.consultationFee) || 0;
    const medicine = Number(billForm.medicineCharges) || 0;
    const other = Number(billForm.otherCharges) || 0;
    return consultation + medicine + other;
  };
  const handleGenerateBill = (e) => {
    e.preventDefault();
    if (
      !billForm.patientName ||
      !billForm.doctorName ||
      !billForm.consultationFee
    ) {
      alert("Please fill all required details.");
      return;
    }
    const totalAmount = calculateTotal();
    const newBill = {
      id: `INV-${String(bills.length + 1).padStart(3, "0")}`, patientName: billForm.patientName, doctorName: billForm.doctorName,
      date: new Date().toISOString().split("T")[0], amount: totalAmount, paymentMethod: billForm.paymentMethod, status: "Paid"
    };
    setBills([newBill, ...bills]);
    setGeneratedBill({
      ...newBill,
      consultationFee: Number(billForm.consultationFee) || 0,
      medicineCharges: Number(billForm.medicineCharges) || 0,
      otherCharges: Number(billForm.otherCharges) || 0
    });
    setBillForm({
      patientName: "", doctorName: "", consultationFee: "", medicineCharges: "",
      otherCharges: "", paymentMethod: "Cash"
    });
    alert("Bill generated successfully.");
  };
  const handlePrint = () => {
    window.print();
  };
  return (
    <div className="billing-page">
      <div className="billing-heading">
        <div>
          <h1>Billing</h1>
          <p> Generate bills, manage payments and view billing history.</p>
        </div>
      </div>
      <div className="billing-card">
        <div className="billing-card-heading">
          <div>
            <h2>Generate Bill</h2>
            <p>Create a new patient invoice</p>
          </div>
          <div className="billing-icon"> ₹ </div>
        </div>
        <form className="billing-form" onSubmit={handleGenerateBill} >
          <div className="billing-field">
            <label> Patient Name </label>
            <input type="text" name="patientName" placeholder="Enter patient name"
              value={billForm.patientName} onChange={handleChange} />
          </div>
          <div className="billing-field">
            <label> Doctor Name </label>
            <input type="text" name="doctorName" placeholder="Enter doctor name"
              value={billForm.doctorName} onChange={handleChange} />
          </div>
          <div className="billing-field">
            <label> Consultation Fee (₹) </label>
            <input type="number" name="consultationFee" placeholder="Enter consultation fee"
              value={billForm.consultationFee} onChange={handleChange} />
          </div>
          <div className="billing-field">
            <label> Medicine Charges (₹) </label>
            <input type="number" name="medicineCharges" placeholder="Enter medicine charges"
              value={billForm.medicineCharges} onChange={handleChange} />
          </div>
          <div className="billing-field">
            <label> Other Charges (₹) </label>
            <input type="number" name="otherCharges" placeholder="Enter other charges"
              value={billForm.otherCharges} onChange={handleChange} />
          </div>
          <div className="billing-field">
            <label> Payment Method </label>
            <select name="paymentMethod" value={billForm.paymentMethod} onChange={handleChange} >
              <option value="Cash"> Cash </option>
              <option value="UPI"> UPI </option>
              <option value="Card"> Card </option>
              <option value="Net Banking"> Net Banking </option>
            </select>
          </div>
          <div className="billing-total">
            <span> Total Amount </span>
            <strong> ₹{calculateTotal().toLocaleString("en-IN")} </strong>
          </div>
          <button type="submit" className="generate-bill-button" > Generate Bill </button>
        </form>
      </div>
      {generatedBill && (
        <div className="invoice-card" id="invoice-section" >
          <div className="invoice-header">
            <div>
              <h2> Meridian Care </h2>
              <p> Hospital Management System </p>
            </div>
            <div className="invoice-title">
              <strong> INVOICE </strong>
              <span> {generatedBill.id} </span>
            </div>
          </div>
          <div className="invoice-info">
            <div>
              <span>Patient</span>
              <strong> {generatedBill.patientName} </strong>
            </div>
            <div>
              <span>Doctor</span>
              <strong> {generatedBill.doctorName} </strong>
            </div>
            <div>
              <span>Date</span>
              <strong> {generatedBill.date} </strong>
            </div>
          </div>
          <div className="invoice-table">
            <div className="invoice-row invoice-table-heading">
              <span> DESCRIPTION
              </span>
              <span> AMOUNT </span>
            </div>
            <div className="invoice-row">
              <span> Consultation Fee </span>
              <strong> ₹
                {generatedBill.consultationFee.toLocaleString("en-IN")}
              </strong>
            </div>
            <div className="invoice-row">
              <span> Medicine Charges </span>
              <strong> ₹
                {generatedBill.medicineCharges.toLocaleString("en-IN")}
              </strong>
            </div>
            <div className="invoice-row">
              <span> Other Charges </span>
              <strong> ₹
                {generatedBill.otherCharges.toLocaleString("en-IN")}
              </strong>
            </div>
            <div className="invoice-total">
              <span> Total Amount </span>
              <strong> ₹
                {generatedBill.amount.toLocaleString("en-IN")}
              </strong>
            </div>
          </div>
          <div className="payment-details">
            <h3> Payment Details </h3>
            <div className="payment-detail-row">
              <span> Payment Method </span>
              <strong> {generatedBill.paymentMethod} </strong>
            </div>
            <div className="payment-detail-row">
              <span> Payment Status </span>
              <strong className="paid"> Paid </strong>
            </div>
          </div>
          <button type="button" className="print-invoice-button" onClick={handlePrint} > 🖨 Print Invoice </button>
        </div>
      )}
      <div className="billing-history-card">
        <div className="history-heading">
          <div>
            <h2> Billing History </h2>
            <p> Previous patient bills and payments </p>
          </div>
          <span className="history-count">
            {bills.length} Bills
          </span>
        </div>
        <div className="billing-table-wrapper">
          <table className="billing-table">
            <thead>
              <tr>
                <th> INVOICE </th>
                <th> PATIENT </th>
                <th> DOCTOR </th>
                <th>  DATE </th>
                <th> AMOUNT  </th>
                <th> PAYMENT </th>
                <th> STATUS </th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill) => (
                <tr key={bill.id}>
                  <td>
                    <strong> {bill.id} </strong>
                  </td>
                  <td> {bill.patientName} </td>
                  <td> {bill.doctorName} </td>
                  <td> {bill.date} </td>
                  <td> ₹
                    {bill.amount.toLocaleString("en-IN")}
                  </td>
                  <td> {bill.paymentMethod} </td>
                  <td>
                    <span className="payment-status"> {bill.status} </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default Billing;