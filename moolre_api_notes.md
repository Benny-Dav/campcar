# Moolre API Notes

  ## 1. API Access

  Base URL: https://api.moolre.com/

  API key / auth method: x-api-key x-api-user

  Sandbox or live test mode: 

  Account / merchant identifier needed: yes, my wallet credentials

  ## 2. Payment Initiation

  Endpoint: https://api.moolre.com/open/transact/payment

  Method: public api key

  Required headers: x-api-user x-api-pubkey

  Required request body: 
  type
required
ID of the function. Must be 1.

1
channel
required
13=MTN, 6=Telecel, 7=AT


MTN
currency
required
Currency for the payment.


GHS - Ghana Cedis
payer
required
Mobile Money number of the payer/customer.

amount
required
Amount to be paid.

externalref
required
Unique ID to identify the payment.

otpcode
(Optional)
One-Time Password sent to the payer.

reference
(Optional)
Reference message for the payment.

sessionid
(Optional)
Session ID from a USSD transaction to skip OTP.

accountnumber
required
Your Moolre Account Number.

  Example request:

  ```json
  {
  const axios = require('axios');

const options = {
  method: 'POST',
  url: 'https://api.moolre.com/open/transact/payment',
  headers: {
    'X-API-USER': 'Your Username',
    'X-API-PUBKEY': 'YOUR_PUBLIC_KEY',
    'Content-Type': 'application/json'
  },
  data: {
  "type": 1,
  "channel": "13",
  "currency": "GHS",
  "payer": "",
  "amount": "",
  "externalref": "",
  "otpcode": "",
  "reference": "",
  "sessionid": "",
  "accountnumber": ""
}
};

axios.request(options).then(function (response) {
  console.log(response.data);
}).catch(function (error) {
  console.error(error);
});
  }

  Example success response:

  {
    {
  "status": 1,
  "code": "TR099",
  "message": null,
  "data": "f25fc80e-791b-495b-8799-dcf87660457d",
  "go": null
}
  }

  Important fields to store:


  Possible errors:
400 invalid otp
400 non-unique key

  ## 3. Payment Status Check

  Endpoint: https://api.moolre.com/open/transact/status

  Method: public

  Lookup field:

  - Moolre reference?
  - External reference?
  - Payment ID?

  Required request body or params:
{type
required
ID of the function. Must be 1.

1
idtype
required
1 = Unique externalref, 2 = Moolre Generated ID


Select ID Type
id
required
The externalref or Moolre ID to be checked.

accountnumber
required
Your Moolre Account Number.

}
  Example response:

  {
    {
  "status": 1,
  "code": "SS01",
  "message": "Transaction Successful",
  "data": {
    "txstatus": 1,
    "txtype": 2,
    "accountnumber": "100000100002",
    "payer": "",
    "payee": "0209151872",
    "amount": "1",
    "value": "1",
    "transactionid": "31772290"
  }

  Possible statuses:

  - pending
  - processing
  - paid
  - failed

  ## 4. Webhook / Callback

  Is webhook supported?

  Webhook URL format:

  Callback/redirect URL format:

  Example webhook payload:

  {
  }

  How to verify webhook:

  ## 5. Disbursement / Payout

  Is this available?

  Endpoint:

  Required fields:

  Example response:

  {
  }

  Should we include in MVP?
  Yes/No:

  ## 6. USSD / SMS

  Available for buildathon?
  Yes/No:

  Relevant docs:

  Potential use in CampusRide:

  ## 7. Integration Decision

  For MVP we will use:

  - Payment initiation:
  - Payment status check:
  - Webhook:
  - Disbursement:
  - USSD:

  Fallback if API fails: